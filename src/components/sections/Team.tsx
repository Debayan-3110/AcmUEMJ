import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Card } from "../ui/Card";
import { GradientText } from "../ui/GradientText";
import { teamData } from "../../data/team";

export const Team: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<"All" | "Leadership" | "Technical" | "Design" | "Operations">("All");

    const categories: ("All" | "Leadership" | "Technical" | "Design" | "Operations")[] = [
        "All",
        "Leadership",
        "Technical",
        "Design",
        "Operations"
    ];

    const filteredMembers = activeCategory === "All"
        ? teamData
        : teamData.filter((member) => member.category === activeCategory);

    return (
        <section id="team" className="py-24 bg-[#030014] relative overflow-hidden">
            {/* Background spotlights */}
            <span className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
            <span className="absolute bottom-1/3 right-0 w-[450px] h-[450px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <span className="text-xs font-semibold tracking-wider text-brand-neon uppercase bg-brand-neon/10 px-3 py-1 rounded-full border border-brand-neon/20">
                        Our Chapters
                    </span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
                        Meet Our <GradientText gradient="from-brand-blue via-brand-purple to-brand-neon" glow>Chapter Leaders</GradientText>
                    </h2>
                    <p className="mt-4 max-w-xl mx-auto text-gray-400 text-sm md:text-base">
                        The talented students guiding our initiatives, workshops, and hackathons at UEM Jaipur.
                    </p>
                </div>

                {/* Categories Tab Selector */}
                <div className="flex flex-wrap items-center justify-center gap-3 mb-16 select-none">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all duration-300 ${activeCategory === cat
                                ? "bg-brand-neon border-brand-neon text-[#030014] shadow-md shadow-brand-neon/20"
                                : "bg-white/3 border-white/5 text-gray-400 hover:text-white hover:border-white/10"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Team Grid with Framer Motion Layout animations */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredMembers.map((member) => (
                            <motion.div
                                key={member.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Team Card Component */}
                                <Card className="flex flex-col items-center text-center p-6 bg-white/2 border border-white/5 hover:border-brand-neon/30 transition-all duration-300">
                                    {/* Photo Profile container */}
                                    <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-brand-blue/30 group-hover:border-brand-neon/60 mb-6 shadow-md shadow-black/40">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            loading="lazy"
                                        />
                                    </div>

                                    <h3 className="text-lg font-display font-bold text-white mb-1 group-hover:text-brand-neon transition-colors duration-300">
                                        {member.name}
                                    </h3>
                                    <span className="text-xs font-sans text-brand-blue/80 font-medium mb-4 block">
                                        {member.role}
                                    </span>

                                    {/* Social Buttons */}
                                    <div className="flex gap-3 mt-auto">
                                        {member.github && (
                                            <a
                                                href={member.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/3 hover:bg-brand-neon/10 hover:text-brand-neon border border-white/5 text-gray-400 transition-colors"
                                                aria-label="GitHub Profile"
                                            >
                                                <Github className="w-4 h-4" />
                                            </a>
                                        )}
                                        {member.linkedin && (
                                            <a
                                                href={member.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/3 hover:bg-brand-blue/10 hover:text-brand-blue border border-white/5 text-gray-400 transition-colors"
                                                aria-label="LinkedIn Profile"
                                            >
                                                <Linkedin className="w-4 h-4" />
                                            </a>
                                        )}
                                        {member.twitter && (
                                            <a
                                                href={member.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/3 hover:bg-blue-400/10 hover:text-blue-400 border border-white/5 text-gray-400 transition-colors"
                                                aria-label="Twitter Profile"
                                            >
                                                <Twitter className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};
