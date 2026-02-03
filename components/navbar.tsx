"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { GradientButton } from "./ui/gradient-button";
import { Menu } from "lucide-react";

export function Navbar() {
    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Expertise", href: "#expertise" },
        { name: "Work", href: "#work" },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-4 md:p-6"
        >
            <GlassCard className="flex items-center justify-between gap-8 px-6 py-3 md:px-8">
                <div className="text-xl font-bold tracking-tight">
                    <span className="text-white">TM</span>
                    <span className="text-accent-primary">.</span>
                </div>

                <ul className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className="text-sm font-medium text-secondary-text transition-colors hover:text-white"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-4">
                    <a href="#contact">
                        <GradientButton variant="primary" className="hidden md:flex h-10 px-5 text-sm">
                            Contact Me
                        </GradientButton>
                    </a>
                    <button className="md:hidden text-white">
                        <Menu size={24} />
                    </button>
                </div>
            </GlassCard>
        </motion.nav>
    );
}
