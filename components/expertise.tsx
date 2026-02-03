"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { Figma, Layers, Palette, Terminal, Database, Cloud } from "lucide-react";

const skills = [
    {
        category: "Design",
        icon: Palette,
        color: "text-accent-primary",
        items: [
            { name: "UI/UX Design", level: 95 },
            { name: "Interaction Design", level: 90 },
            { name: "Design Systems", level: 85 },
            { name: "Figma Prototyping", level: 95 },
        ],
    },
    {
        category: "Engineering",
        icon: Terminal,
        color: "text-accent-secondary",
        items: [
            { name: "React / Next.js", level: 95 },
            { name: "TypeScript", level: 90 },
            { name: "Node.js / Hono", level: 85 },
            { name: "PostgreSQL / Supabase", level: 80 },
        ],
    },
];

export function Expertise() {
    return (
        <section id="expertise" className="relative py-24 px-4 overflow-hidden">
            <div className="mx-auto max-w-6xl space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="font-heading text-4xl font-bold md:text-5xl">
                        My <span className="text-secondary-text">Expertise</span>
                    </h2>
                    <p className="mt-4 text-lg text-secondary-text">
                        A unique blend of creative design and technical engineering.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {skills.map((skillGroup, index) => (
                        <GlassCard key={skillGroup.category} className="p-8 hoverEffect" hoverEffect>
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`p-3 rounded-xl bg-surface-elevated ${skillGroup.color}`}>
                                    <skillGroup.icon size={32} />
                                </div>
                                <h3 className="text-2xl font-bold font-heading">{skillGroup.category}</h3>
                            </div>

                            <div className="space-y-6">
                                {skillGroup.items.map((item, i) => (
                                    <div key={item.name} className="space-y-2">
                                        <div className="flex justify-between text-sm font-medium">
                                            <span className="text-white">{item.name}</span>
                                            <span className="text-secondary-text">{item.level}%</span>
                                        </div>
                                        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-elevated">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${item.level}%` }}
                                                transition={{ duration: 1, delay: index * 0.2 + i * 0.1 }}
                                                className={`h-full rounded-full ${index === 0 ? 'bg-accent-primary' : 'bg-accent-secondary'}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
