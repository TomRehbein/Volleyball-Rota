import React, { useState, useEffect, useRef } from "react";
import "./AnimatedPlayerDot.css";

function AnimatedPlayerDot({
    name = "•",
    color = "#3b82f6",
    textColor = "#ffffff",
    keyframes = [],
    defaultPosition = { x: 50, y: 50 },
}) {
    const [position, setPosition] = useState(defaultPosition);
    const [isAnimating, setIsAnimating] = useState(false);
    const timeoutsRef = useRef([]);
    const animationRef = useRef(null);
    const currentPositionRef = useRef(defaultPosition);

    // Update currentPositionRef when position changes
    useEffect(() => {
        currentPositionRef.current = position;
    }, [position]);

    // Cleanup function für alle Timeouts und Animationen
    const cleanup = () => {
        timeoutsRef.current.forEach((timeout) => clearTimeout(timeout));
        timeoutsRef.current = [];
        if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
            animationRef.current = null;
        }
    };

    // Animation executor function
    const executeAnimation = (keyframe, startPos) => {
        const startTime = Date.now();
        const duration = keyframe.duration || 1000;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            let newX
            let newY
            if ("curveX" in keyframe && "curveY" in keyframe) {
                const t = progress;

                newX = (1 - t) * (1 - t) * startPos.x +
                    2 * (1 - t) * t * keyframe.curveX +
                    t * t * keyframe.x;
                newY = (1 - t) * (1 - t) * startPos.y +
                    2 * (1 - t) * t * keyframe.curveY +
                    t * t * keyframe.y;
            } else {
                const easeValue =
                    progress < 0.5
                        ? 2 * progress * progress
                        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                newX = startPos.x + (keyframe.x - startPos.x) * easeValue;
                newY = startPos.y + (keyframe.y - startPos.y) * easeValue;
            }

            const newPosition = { x: newX, y: newY };
            setPosition(newPosition);
            currentPositionRef.current = newPosition;

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(animate);
            } else {
                setIsAnimating(false);
            }
        };

        setIsAnimating(true);
        animate();
    };

    // Setup animations when component mounts or animations change
    useEffect(() => {
        cleanup();

        // Reset position to default when animations change
        setPosition(defaultPosition);
        currentPositionRef.current = defaultPosition;

        // Sort animations by startTime to ensure proper order
        const sortedKeyframes = [...keyframes].sort(
            (a, b) => (a.startTime || 0) - (b.startTime || 0)
        );

        sortedKeyframes.forEach((keyframe, index) => {
            const timeout = setTimeout(() => {
                // Use the current position at the time the animation starts
                const startPos = { ...currentPositionRef.current };
                executeAnimation(keyframe, startPos);
            }, keyframe.startTime || 0);

            timeoutsRef.current.push(timeout);
        });

        return cleanup;
    }, [keyframes, defaultPosition]);

    return (
        <div
            className={`player-dot ${name.toLowerCase() === "" ? "ball" : ""}`}
            style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                backgroundColor: color,
                color: textColor,
                boxShadow: isAnimating
                    ? "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                    : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
            }}
        >
            {name}
        </div>
    );
}

export default AnimatedPlayerDot;
