import type { Point } from "../model/types";

/** One cubic Bézier segment. */
export interface Segment {
  p0: Point;
  c1: Point;
  c2: Point;
  p3: Point;
}

interface Sample {
  /** Arc length from the path start. */
  s: number;
  x: number;
  y: number;
}

export interface Path {
  segments: readonly Segment[];
  samples: readonly Sample[];
  length: number;
}

const SAMPLES_PER_SEGMENT = 24;

const sub = (a: Point, b: Point): Point => ({ x: a.x - b.x, y: a.y - b.y });
const dist = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y);
const mirror = (p: Point, around: Point): Point => ({ x: 2 * around.x - p.x, y: 2 * around.y - p.y });

/** Removes consecutive duplicates so the spline never sees zero-length segments. */
const dedupe = (points: readonly Point[]): Point[] =>
  points.filter((p, i) => {
    const prev = points[i - 1];
    return i === 0 || !prev || dist(p, prev) > 1e-9;
  });

/**
 * Converts the span p1 → p2 of a centripetal Catmull-Rom spline (neighbours p0, p3) into a cubic Bézier.
 * Centripetal parametrisation avoids cusps and self-intersections at sharp waypoints.
 */
const catmullRomSegment = (p0: Point, p1: Point, p2: Point, p3: Point): Segment => {
  const d1 = Math.sqrt(dist(p0, p1));
  const d2 = Math.sqrt(dist(p1, p2));
  const d3 = Math.sqrt(dist(p2, p3));
  const third = sub(p2, p1);

  const c1 =
    d1 < 1e-6
      ? { x: p1.x + third.x / 3, y: p1.y + third.y / 3 }
      : {
          x: (d1 * d1 * p2.x - d2 * d2 * p0.x + (2 * d1 * d1 + 3 * d1 * d2 + d2 * d2) * p1.x) / (3 * d1 * (d1 + d2)),
          y: (d1 * d1 * p2.y - d2 * d2 * p0.y + (2 * d1 * d1 + 3 * d1 * d2 + d2 * d2) * p1.y) / (3 * d1 * (d1 + d2)),
        };
  const c2 =
    d3 < 1e-6
      ? { x: p2.x - third.x / 3, y: p2.y - third.y / 3 }
      : {
          x: (d3 * d3 * p1.x - d2 * d2 * p3.x + (2 * d3 * d3 + 3 * d3 * d2 + d2 * d2) * p2.x) / (3 * d3 * (d3 + d2)),
          y: (d3 * d3 * p1.y - d2 * d2 * p3.y + (2 * d3 * d3 + 3 * d3 * d2 + d2 * d2) * p2.y) / (3 * d3 * (d3 + d2)),
        };
  return { p0: p1, c1, c2, p3: p2 };
};

const bezierPoint = ({ p0, c1, c2, p3 }: Segment, u: number): Point => {
  const v = 1 - u;
  const a = v * v * v;
  const b = 3 * v * v * u;
  const c = 3 * v * u * u;
  const d = u * u * u;
  return { x: a * p0.x + b * c1.x + c * c2.x + d * p3.x, y: a * p0.y + b * c1.y + c * c2.y + d * p3.y };
};

/** Smooth curve through all points (straight line for two points), sampled for arc-length lookups. */
export const buildPath = (points: readonly Point[]): Path => {
  const pts = dedupe(points);
  const first = pts[0];
  if (!first) throw new Error("A path needs at least one point");

  const segments: Segment[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i] as Point;
    const p2 = pts[i + 1] as Point;
    const p0 = pts[i - 1] ?? mirror(p2, p1);
    const p3 = pts[i + 2] ?? mirror(p1, p2);
    segments.push(catmullRomSegment(p0, p1, p2, p3));
  }

  const samples: Sample[] = [{ s: 0, x: first.x, y: first.y }];
  let length = 0;
  let prev = first;
  for (const segment of segments) {
    for (let k = 1; k <= SAMPLES_PER_SEGMENT; k++) {
      const point = bezierPoint(segment, k / SAMPLES_PER_SEGMENT);
      length += dist(prev, point);
      samples.push({ s: length, x: point.x, y: point.y });
      prev = point;
    }
  }
  return { segments, samples, length };
};

/** Index of the last sample with s <= target. */
const sampleIndex = (samples: readonly Sample[], target: number): number => {
  let lo = 0;
  let hi = samples.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if ((samples[mid] as Sample).s <= target) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

/** Point at arc length `s` (clamped to the path). */
export const pointAtLength = (path: Path, s: number): Point => {
  const { samples } = path;
  const clamped = Math.min(Math.max(s, 0), path.length);
  const i = sampleIndex(samples, clamped);
  const a = samples[i] as Sample;
  const b = samples[i + 1];
  if (!b || b.s === a.s) return { x: a.x, y: a.y };
  const p = (clamped - a.s) / (b.s - a.s);
  return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
};

/** Unit direction of travel at arc length `s`; undefined for zero-length paths. */
export const tangentAtLength = (path: Path, s: number): Point | undefined => {
  if (path.length === 0) return undefined;
  const delta = Math.min(1, path.length / 2);
  const from = Math.min(Math.max(s - delta, 0), path.length - 2 * delta);
  const a = pointAtLength(path, from);
  const b = pointAtLength(path, from + 2 * delta);
  const d = dist(a, b);
  return d === 0 ? undefined : { x: (b.x - a.x) / d, y: (b.y - a.y) / d };
};

const fmt = (n: number): string => (Math.round(n * 100) / 100).toString();
const pt = ({ x, y }: Point): string => `${fmt(x)} ${fmt(y)}`;

/** SVG path data made of real cubic curves. */
export const pathData = (path: Path): string => {
  const first = path.samples[0];
  if (!first) return "";
  if (path.segments.length === 0) return `M${pt(first)}`;
  return path.segments.reduce(
    (d, { c1, c2, p3 }) => `${d} C${pt(c1)} ${pt(c2)} ${pt(p3)}`,
    `M${pt(first)}`,
  );
};

/** SVG path data for the part between arc lengths `from` and `to`, as a dense polyline. */
export const subPathData = (path: Path, from: number, to: number): string => {
  if (to <= from) return "";
  const start = pointAtLength(path, from);
  const end = pointAtLength(path, to);
  const inner = path.samples.filter((sample) => sample.s > from && sample.s < to);
  return [start, ...inner, end].map((p, i) => `${i === 0 ? "M" : "L"}${pt(p)}`).join(" ");
};
