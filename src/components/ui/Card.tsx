import React from "react";
import { motion } from "framer-motion";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hoverGlow?: boolean;
    onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = "",
    hoverGlow = true,
    onClick,
}) => {
    return (
        <motion.div
            onClick={onClick}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`glass-card p-6 rounded-2xl relative overflow-hidden group cursor-pointer ${className}`}
        >
            {/* Sleek top/left light border effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-brand-blue/10 to-brand-neon/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

            {hoverGlow && (
                <span className="absolute -inset-px bg-gradient-to-r from-brand-blue/30 via-brand-purple/30 to-brand-neon/30 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 rounded-2xl -z-10 pointer-events-none" />
            )}

            <div className="relative z-10">{children}</div>
        </motion.div>
    );
};
