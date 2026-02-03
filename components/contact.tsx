"use client";

import { motion } from "framer-motion";
import { GradientButton } from "./ui/gradient-button";
import { Mail, Linkedin, Github, Twitter } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="relative py-24 px-4 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-accent-primary/5 via-transparent to-transparent" />

            <div className="mx-auto max-w-4xl text-center space-y-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-success text-sm font-medium mb-4"
                >
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
                    </span>
                    Available for new opportunities
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="font-heading text-5xl md:text-7xl font-bold tracking-tight"
                >
                    Let's build something <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">
                        extraordinary.
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-xl text-secondary-text max-w-2xl mx-auto"
                >
                    Whether you have a project in mind or just want to chat about design and tech, I'm just a message away.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
                >
                    <a href="mailto:thiruvenkatam8080@gmail.com">
                        <GradientButton className="h-12 px-8 text-lg">
                            <Mail className="mr-2" size={20} />
                            Say Hello
                        </GradientButton>
                    </a>

                    <div className="flex gap-4">
                        <a href="https://www.linkedin.com/in/thiruvenkatamv" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-surface-elevated text-secondary-text hover:text-white hover:bg-white/10 transition-all border border-white/5">
                            <Linkedin size={24} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
