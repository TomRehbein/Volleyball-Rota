import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ALL_SYSTEMS } from "../../systems";
import { courtPositionAt } from "../../model/rules";
import { ROLES } from "../../model/roles";
import type { Scene } from "../../model/types";
import { ReceptionOverlay } from "./ReceptionOverlay";

const renderAt = (scene: Scene, t: number) =>
  renderToStaticMarkup(
    <svg>
      <ReceptionOverlay scene={scene} timeline={{ getTime: () => t, subscribe: () => () => {} }} />
    </svg>,
  );

for (const system of ALL_SYSTEMS) {
  it(`shows the receivers through each pass in ${system.id} ${JSON.stringify(system.selected ?? {})}`, () => {
    const count = system.selected?.annahme === "w" ? 5 : system.selected?.annahme === "4er" ? 4 : 3;
    for (const scene of system.scenes) {
      const passes = scene.contacts?.filter((contact) => contact.action === "pass") ?? [];
      expect(scene.receptions?.length ?? 0).toBe(passes.length);
      for (const [i, pass] of passes.entries()) {
        const reception = scene.receptions?.[i];
        if (!reception) throw new Error(scene.id);
        const { from, receivers } = reception;
        expect(new Set(receivers).size).toBe(count);
        const markup = renderAt(scene, from);
        expect(markup.match(/<polygon/g)).toHaveLength(count);
        for (const position of receivers) {
          const player = scene.players.find((p) => courtPositionAt(p, from) === position);
          if (!player) throw new Error(`Missing receiver on ${position}`);
          expect(markup).toContain(`>${ROLES[player.role].label} ${position}</text>`);
          if (system.id === "5-1-libero" || system.id === "6-2") expect(["OH", "L"]).toContain(player.role);
        }
        expect(renderAt(scene, from - 1)).not.toContain("<polygon");
        expect(renderAt(scene, pass.at)).toBe(markup);
        expect(renderAt(scene, pass.at + 1)).not.toContain("<polygon");
      }
    }
  });
}
