import React from "react";
import { motion } from "framer-motion";
import { GradientText } from "./GradientText";

interface SectionHeadingProps {
    title: string;
    gradientTitle?: string;
    subtitle?: string;
    centered?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
    title,
    gradientTitle = "",
    subtitle,
    centered = true,
}) => {
    return (
        <div className={`mb-12 flex flex-col ${centered ? "items-center text-center" : "items-start text-left"}`}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="text-xs font-semibold tracking-wider text-brand-neon uppercase bg-brand-neon/10 px-3 py-1 rounded-full border border-brand-neon/20">
                    UEM Jaipur ACM Student Chapter
                </span>
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-4 text-3xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight"
            >
                {title}{" "}
                {gradientTitle && (
                    <GradientText gradient="from-brand-blue to-brand-neon" glow>
                        {gradientTitle}
                    </GradientText>
                )}
            </motion.h2>

            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-4 max-w-2xl text-base md:text-lg text-gray-400 font-sans"
                >
                    {subtitle}
                </motion.p>
            )}

            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "80px" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-1 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-neon mt-6 rounded-full"
            />
        </div>
    );
};
