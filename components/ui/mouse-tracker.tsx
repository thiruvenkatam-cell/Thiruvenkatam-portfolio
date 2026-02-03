"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function MouseTracker() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX - 16); // Center the cursor div (w-8 = 32px / 2 = 16)
            mouseY.set(e.clientY - 16);
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [mouseX, mouseY]);

    return (
        <>
            {/* Glow Effect */}
            <motion.div
                className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(600px circle at ${springX.get() + 16}px ${springY.get() + 16}px, rgba(249, 115, 22, 0.06), transparent 40%)`,
                }}
            />

            {/* Custom Cursor Ring */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-50 h-8 w-8 rounded-full border border-accent-primary/50 hidden md:block"
                style={{
                    x: springX,
                    y: springY,
                }}
            />

            {/* Inner Dot */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-50 h-2 w-2 rounded-full bg-accent-primary hidden md:block"
                style={{
                    x: useSpring(mouseX, { damping: 40, stiffness: 400 }), // Slightly delayed follow for dot
                    y: useSpring(mouseY, { damping: 40, stiffness: 400 }),
                    translateX: 12, // Center relative to 32px ring (16 - 4 = 12)
                    translateY: 12,
                }}
            />
        </>
    );
}
