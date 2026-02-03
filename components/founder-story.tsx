"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { GradientButton } from "./ui/gradient-button";
import { ArrowRight, Layers, Layout, Zap, Rocket } from "lucide-react";
import Image from "next/image";

export function FounderStory() {
    return (
        <section className="relative py-24 px-4 overflow-hidden">
            <div className="mx-auto max-w-6xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="h-px w-8 bg-accent-primary" />
                                <span className="text-accent-primary font-medium tracking-wider uppercase">Founder Story</span>
                            </div>
                            <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
                                Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">Happy Sketch</span>
                            </h2>
                        </div>

                        <p className="text-lg text-secondary-text leading-relaxed">
                            Happy Sketch was born from a simple frustration: the disconnect between design and code. As a designer who codes, I wanted to build a bridge that allows creative freedom without technical debt.
                        </p>

                        <div className="space-y-4">
                            {[
                                { icon: Layout, title: "Visual Logic", desc: "Design interfaces with real production constraints." },
                                { icon: Zap, title: "Instant Code", desc: "Export clean, component-based React code." },
                                { icon: Rocket, title: "Ship Faster", desc: "Reduce handover time by 80%." }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="p-2 rounded-lg bg-surface-elevated text-accent-secondary mt-1">
                                        <item.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">{item.title}</h4>
                                        <p className="text-sm text-secondary-text">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <GradientButton className="mt-4">
                            Read the Full Story <ArrowRight size={18} />
                        </GradientButton>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Abstract representation of the platform or screenshot */}
                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-surface-elevated/50 shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10" />
                            {/* Placeholder for actual product screenshot/illustration */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-white/20 font-heading text-4xl font-bold">Product Architecture</span>
                            </div>

                            {/* Floating Elements Animation */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-10 right-10 p-4 rounded-xl bg-surface/80 backdrop-blur-md border border-white/10 shadow-xl"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-3 w-3 rounded-full bg-red-500" />
                                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                                    <div className="h-3 w-3 rounded-full bg-green-500" />
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-10 left-10 p-4 rounded-xl bg-surface/80 backdrop-blur-md border border-white/10 shadow-xl"
                            >
                                <div className="space-y-2 w-32">
                                    <div className="h-2 w-full rounded bg-white/20" />
                                    <div className="h-2 w-2/3 rounded bg-white/20" />
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
