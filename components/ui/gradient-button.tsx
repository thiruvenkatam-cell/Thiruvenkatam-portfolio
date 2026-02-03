"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface GradientButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    variant?: "primary" | "secondary";
    className?: string;
}

export function GradientButton({
    children,
    variant = "primary",
    className,
    ...props
}: GradientButtonProps) {
    const isPrimary = variant === "primary";

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "relative flex items-center justify-center gap-2 rounded-full px-8 py-3 font-medium transition-all duration-300",
                isPrimary
                    ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/25 hover:shadow-accent-primary/40"
                    : "border border-white/10 bg-surface-elevated text-primary-text hover:bg-surface-elevated/80 hover:border-white/20",
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
