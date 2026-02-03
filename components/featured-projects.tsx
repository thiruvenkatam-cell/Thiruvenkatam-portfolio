"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { GradientButton } from "./ui/gradient-button";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        title: "Happy Sketch",
        category: "SaaS Product",
        description: "An AI-powered design-to-code platform that instantly converts wireframes into production-ready React code. Features include interactive canvas, real-time code generation, and project management.",
        image: "/uploaded_media_1770134394111.png", // Using the uploaded image as a placeholder/example
        tech: ["Next.js", "AI", "Canvas API", "Tailwind"],
        gradient: "from-purple-500/20 to-blue-500/20",
        link: "#",
        github: "#"
    },
];

export function FeaturedProjects() {
    return (
        <section id="work" className="relative py-24 px-4 overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-1/3 right-0 -mr-64 h-96 w-96 rounded-full bg-accent-primary/10 blur-[128px]" />
            <div className="absolute bottom-1/3 left-0 -ml-64 h-96 w-96 rounded-full bg-accent-secondary/10 blur-[128px]" />

            <div className="mx-auto max-w-6xl space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="font-heading text-4xl font-bold md:text-5xl">
                        Featured <span className="text-secondary-text">Work</span>
                    </h2>
                </motion.div>

                <div className="space-y-16">
                    {projects.map((project, index) => (
                        <GlassCard
                            key={project.title}
                            className="group relative overflow-hidden border-white/5 p-0 sm:grid sm:grid-cols-2 gap-0"
                        >
                            {/* Image Section */}
                            <div className={`relative h-64 sm:h-full min-h-[400px] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                                <div className="absolute inset-0 flex items-center justify-center text-white/10 font-bold text-6xl rotate-[-15deg] scale-150 whitespace-nowrap opacity-20 select-none">
                                    {project.title}
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="relative flex flex-col justify-center p-8 md:p-12 space-y-6 z-10 bg-surface/40 backdrop-blur-md">
                                <span className="text-accent-primary text-sm font-semibold tracking-wider uppercase">
                                    {project.category}
                                </span>
                                <h3 className="text-3xl font-bold font-heading text-white group-hover:text-accent-secondary transition-colors duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-secondary-text leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-secondary-text">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
