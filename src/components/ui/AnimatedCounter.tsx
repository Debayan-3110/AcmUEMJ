import React, { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

interface AnimatedCounterProps {
    value: number;
    duration?: number; // duration in seconds
    suffix?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
    value,
    duration = 1.5,
    suffix = "",
}) => {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (isInView) {
            const controls = animate(0, value, {
                duration: duration,
                ease: "easeOut",
                onUpdate: (latest) => {
                    // Handle floats vs integers
                    if (value % 1 === 0) {
                        setCount(Math.floor(latest));
                    } else {
                        setCount(Number(latest.toFixed(1)));
                    }
                },
            });
            return () => controls.stop();
        }
    }, [isInView, value, duration]);

    return (
        <span ref={ref} className="tabular-nums font-bold">
            {count}
            {suffix}
        </span>
    );
};
