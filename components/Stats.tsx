"use client";

import { motion } from "framer-motion";

const stats = [
    { label: "People have joined", value: "45,434" },
    { label: "Airdrops Distributed", value: "12" }, // Placeholder value
    { label: "Total Value Locked", value: "$1.2M" }, // Placeholder value
];

export function Stats() {
    return (
        <section className="border-y border-white/10 bg-[#181A1E]">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-around">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="mb-1 font-heading text-3xl font-bold text-[#F0B90B] sm:text-4xl">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-400 uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
