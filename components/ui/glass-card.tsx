import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = false }: GlassCardProps) {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-2xl border border-white/10 bg-surface/50 p-6 backdrop-blur-xl transition-all duration-300",
                hoverEffect && "hover:border-white/20 hover:bg-surface-elevated/60 hover:shadow-lg hover:-translate-y-1",
                className
            )}
        >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            {children}
        </div>
    );
}
