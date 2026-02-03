"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Code, Palette, Globe, Smartphone, Languages } from "lucide-react";

export function AboutBento() {
    return (
        <section id="about" className="relative py-24 px-4 overflow-hidden">
            <div className="mx-auto max-w-6xl space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="font-heading text-4xl font-bold md:text-5xl">
                        About <span className="text-secondary-text">Me</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2 h-auto md:h-[600px]">
                    {/* Main Profile Card - Spans 2 cols, 2 rows */}
                    <GlassCard className="col-span-1 md:col-span-2 md:row-span-2 flex flex-col justify-center gap-6 p-8 md:p-12 hoverEffect">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/20 text-accent-primary">
                            <Palette size={24} />
                        </div>
                        <h3 className="font-heading text-3xl font-bold">
                            Bridging the gap between <span className="text-accent-primary">Design</span> and <span className="text-accent-secondary">Engineering</span>.
                        </h3>
                        <p className="text-lg text-secondary-text leading-relaxed">
                            I'm a multidisciplinary builder with a passion for creating intuitive, beautiful, and performant digital experiences. With a background in both UI/UX and Full Stack Development, I don't just design the way it looks, I engineer the way it works.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-4">
                            {["React", "Next.js", "TypeScript", "Tailwind", "Figma", "Node.js"].map((tech) => (
                                <span key={tech} className="rounded-full border border-white/10 bg-surface px-3 py-1 text-sm text-secondary-text">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </GlassCard>

                    {/* Product Focus - Replaces Experience */}
                    <GlassCard className="col-span-1 md:col-span-1 md:row-span-1 flex flex-col justify-center p-8 hoverEffect">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-secondary/20 text-accent-secondary">
                                <Code size={20} />
                            </div>
                            <h4 className="font-medium text-lg">Focus</h4>
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">Zero to One</div>
                        <p className="text-sm text-secondary-text">Building Scalable SaaS Products</p>
                    </GlassCard>

                    {/* Japanese Language Badge - Unique Differentiator */}
                    <GlassCard className="col-span-1 md:col-span-1 md:row-span-1 flex flex-col justify-center p-8 relative overflow-hidden group hoverEffect">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 h-32 w-32 rounded-full bg-red-500/10 blur-2xl transition-all group-hover:bg-red-500/20" />
                        <div className="flex items-center gap-4 mb-4">
                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/20 text-red-500">
                                <Languages size={20} />
                            </div>
                            <h4 className="font-medium text-lg">Language</h4>
                        </div>
                        <div className="text-2xl font-bold text-white mb-2">Japanese (N3)</div>
                        <p className="text-sm text-secondary-text">Currently learning & exploring Japanese culture.</p>
                        <div className="absolute bottom-4 right-4 opacity-10 text-4xl font-black">
                            日本語
                        </div>
                    </GlassCard>
                </div>
            </div>
        </section>
    );
}
