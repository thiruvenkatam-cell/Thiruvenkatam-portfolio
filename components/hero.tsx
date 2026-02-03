"use client";

import { motion } from "framer-motion";
import { GradientButton } from "./ui/gradient-button";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
            {/* Background Ambience */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-accent-primary/20 blur-[100px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent-secondary/20 blur-[100px] animate-pulse delay-1000" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl space-y-8"
            >
                <div className="space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-lg font-medium tracking-wide text-accent-secondary uppercase"
                    >
                        Design • Engineer • Innovate
                    </motion.h2>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="font-heading text-6xl font-bold tracking-tight text-white md:text-8xl lg:text-9xl"
                    >
                        Thiruvenkatam
                        <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                            .V
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="mx-auto max-w-2xl text-xl text-secondary-text md:text-2xl"
                    >
                        Founder, Product Designer & Software Engineer building the future of digital experiences.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                >
                    <a href="#work">
                        <GradientButton className="group min-w-[160px]">
                            View My Work
                            <ArrowRight className="transition-transform group-hover:translate-x-1" size={18} />
                        </GradientButton>
                    </a>

                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
                <div className="h-10 w-6 rounded-full border-2 border-white/20 p-1">
                    <div className="h-1.5 w-full rounded-full bg-white animate-bounce" />
                </div>
            </motion.div>
        </section>
    );
}
