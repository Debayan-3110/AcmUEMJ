import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";

export const Hero: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const particles: {
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;
            color: string;
        }[] = [];

        const colors = ["#0A84FF", "#943AEC", "#00F0FF"];

        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                radius: Math.random() * 2 + 1,
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", handleResize);

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            // Render starfield
            particles.forEach((p) => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = p.color;
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;
            });

            // Connect close particles with subtle lines
            ctx.shadowBlur = 0;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${0.07 * (1 - dist / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030014] pt-20">
            {/* Particle Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

            {/* Mesh Background */}
            <div className="absolute inset-0 z-0 bg-mesh-gradient pointer-events-none opacity-40" />

            {/* Dark vignette overlay */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-[#030014]/60 to-[#030014] pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center"
                >
                    {/* Tag / Badge */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/10 backdrop-blur-md text-brand-neon text-xs font-semibold uppercase tracking-wider mb-8"
                    >
                        <Sparkles className="w-4 h-4 animate-pulse" />
                        <span>Empowering Innovation & Learning</span>
                    </motion.div>

                    {/* Main Chapter Heading */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl sm:text-6xl md:text-8xl font-bold font-display tracking-tight text-white mb-6 leading-none"
                    >
                        ACM UEMJ
                        <br />
                        <span className="bg-gradient-to-r from-brand-blue via-brand-purple to-brand-neon bg-clip-text text-transparent text-glow">
                            Student Chapter
                        </span>
                    </motion.h1>

                    {/* Tagline */}
                    <motion.p
                        variants={itemVariants}
                        className="max-w-2xl text-lg sm:text-2xl text-gray-300 font-sans font-light mb-10 leading-relaxed"
                    >
                        {siteConfig.tagline}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center gap-4 justify-center"
                    >
                        <a
                            href={siteConfig.whatsappJoinGroup}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative px-8 py-3.5 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-neon rounded-full font-medium text-white shadow-lg hover:shadow-brand-neon/30 transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2 group overflow-hidden"
                        >
                            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <span>Join Our Community</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>

                        <a
                            href="#about"
                            className="px-8 py-3.5 border border-white/10 hover:border-brand-blue/40 text-gray-300 hover:text-white rounded-full font-medium backdrop-blur-md transition-all duration-300 transform hover:scale-105"
                        >
                            Explore Activities
                        </a>
                    </motion.div>

                    {/* Scroll Down Hint */}
                    <motion.div
                        variants={itemVariants}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors duration-300 cursor-pointer pointer-events-auto"
                        onClick={() => {
                            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll down</span>
                        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex items-start justify-center p-1.5">
                            <motion.div
                                animate={{
                                    y: [0, 12, 0],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    repeatType: "loop",
                                }}
                                className="w-1.5 h-1.5 bg-brand-neon rounded-full"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Elegant SVG Diagonal Wave Bottom Divider */}
            <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 translate-y-[2px]">
                <svg
                    data-name="Layer 1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                    className="relative block w-full h-[60px] fill-[#030014]"
                >
                    <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1130.43,109.84,1059.21,112.23,985.66,92.83Z"></path>
                </svg>
            </div>
        </section>
    );
};
