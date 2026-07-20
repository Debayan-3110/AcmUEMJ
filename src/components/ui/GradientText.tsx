import React from "react";

interface GradientTextProps {
    children: React.ReactNode;
    gradient?: string;
    className?: string;
    glow?: boolean;
}

export const GradientText: React.FC<GradientTextProps> = ({
    children,
    gradient = "from-brand-blue via-brand-purple to-brand-neon",
    className = "",
    glow = false
}) => {
    return (
        <span
            className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${glow ? "text-glow" : ""
                } ${className}`}
        >
            {children}
        </span>
    );
};
