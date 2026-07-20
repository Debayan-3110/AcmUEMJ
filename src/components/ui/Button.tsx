import React from "react";
import { motion } from "framer-motion";

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
    variant?: "primary" | "secondary" | "outline" | "glow";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    size = "md",
    children,
    className = "",
    ...props
}) => {
    const baseStyles = "relative inline-flex items-center justify-center font-medium rounded-full overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-black";

    const variants = {
        primary: "bg-brand-blue text-white hover:bg-blue-600 shadow-lg hover:shadow-brand-blue/30",
        secondary: "bg-brand-purple text-white hover:bg-purple-600 shadow-lg hover:shadow-brand-purple/30",
        outline: "border-2 border-brand-blue/60 text-brand-blue hover:text-white hover:bg-brand-blue hover:border-brand-blue",
        glow: "bg-transparent text-white border-2 border-brand-neon/60 glow-btn"
    };

    const sizes = {
        sm: "px-4 py-1.5 text-sm",
        md: "px-6 py-2.5 text-base",
        lg: "px-8 py-3.5 text-lg"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {variant === "glow" && (
                <span className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-neon opacity-0 hover:opacity-20 transition-opacity duration-300" />
            )}
            <span className="relative z-10">{children}</span>
        </motion.button>
    );
};
