import React, { useState, useEffect, useRef } from 'react';
import './PlayerDot.css';

function PlayerDot({
    name = "•",
    color = "#3b82f6",
    animations = [],
    defaultPosition = { x: 50, y: 50 }
}) {
    const [position, setPosition] = useState(defaultPosition);
    const [isAnimating, setIsAnimating] = useState(false);
    const timeoutsRef = useRef([]);
    const animationRef = useRef(null);

    // Cleanup function für alle Timeouts und Animationen
    const cleanup = () => {
        timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
        timeoutsRef.current = [];
        if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
            animationRef.current = null;
        }
    };

    // Animation executor function
    const executeAnimation = (animation) => {
        const startTime = Date.now();
        const startPos = { ...position };
        const duration = animation.duration || 1000;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-in-out)
            const easeInOut = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            const newX = startPos.x + (animation.x - startPos.x) * easeInOut;
            const newY = startPos.y + (animation.y - startPos.y) * easeInOut;

            setPosition({ x: newX, y: newY });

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

        animations.forEach((animation) => {
            const timeout = setTimeout(() => {
                executeAnimation(animation);
            }, animation.startTime || 0);

            timeoutsRef.current.push(timeout);
        });

        return cleanup;
    }, [animations]);

    // Reset position when animations change
    useEffect(() => {
        if (animations.length === 0) {
            setPosition({ x: 50, y: 50 });
        }
    }, [animations]);

    return (
        <div className='player-dot' style={{
            left: `${position.x}%`,
            top: `${position.y}%`,
            backgroundColor: color,
            boxShadow: isAnimating
                ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            scale: isAnimating ? 1.1 : 1,
            zIndex: isAnimating ? 10 : 1
        }}>
            {name}
        </div>
    );
};

export default PlayerDot;
