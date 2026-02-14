"use client";

import { motion } from "framer-motion";
import { Clock, Trophy, Users, Zap } from "lucide-react";

const features = [
    {
        icon: Clock,
        title: "Flexible Timings",
        description: "Classes from 4 AM to 11 PM IST to suit every student's schedule.",
    },
    {
        icon: Trophy,
        title: "Proven Results",
        description: "Consistent track record in JEE, NEET, and Board exams.",
    },
    {
        icon: Users,
        title: "Expert Mentorship",
        description: "Personalized guidance from top-tier educators.",
    },
    {
        icon: Zap,
        title: "Futuristic Learning",
        description: "AI-driven analytics and adaptive learning paths.",
    },
];

export function Features() {
    return (
        <section className="py-20 bg-black relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-orbitron text-white mb-4">
                        Why Choose <span className="text-primary">Swaram?</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        We combine traditional teaching excellence with cutting-edge technology to give you the competitive edge.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-8 rounded-2xl border border-white/10 hover:border-primary/50 group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                <feature.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 font-orbitron">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
