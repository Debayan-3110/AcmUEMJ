import React from "react";
import { motion } from "framer-motion";
import { Calendar, User, AlertCircle, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GradientText } from "../ui/GradientText";
import { eventsData } from "../../data/events";

export const Announcement: React.FC = () => {
    // Extract Distinguished Speaker Program 2025 details
    const dsp = eventsData.find((e) => e.id === "dsp-2025");

    if (!dsp) return null;

    return (
        <section className="py-16 bg-[#030014] relative overflow-hidden border-y border-white/5">
            {/* Glow highlight */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-brand-neon/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative glass-card p-8 md:p-12 rounded-3xl overflow-hidden border border-brand-neon/20 hover:border-brand-neon/40 shadow-2xl transition-all duration-300">
                        {/* Corner Accent badge */}
                        <div className="absolute top-0 right-0 bg-brand-neon px-6 py-1 text-[10px] font-bold uppercase tracking-widest text-[#030014] rounded-bl-2xl">
                            Upcoming Event
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            {/* Speaker Card / Flyer visual (Left) */}
                            <div className="lg:col-span-4 flex flex-col items-center">
                                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-2 border-brand-neon/60 shadow-lg group">
                                    <img
                                        src={dsp.speaker?.image}
                                        alt={dsp.speaker?.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                                        <span className="text-[10px] text-brand-neon font-bold uppercase tracking-wider">
                                            Keynote Speaker
                                        </span>
                                        <h4 className="text-white text-sm font-display font-bold">
                                            {dsp.speaker?.name}
                                        </h4>
                                    </div>
                                </div>
                            </div>

                            {/* Event Content Details (Right) */}
                            <div className="lg:col-span-8 space-y-6">
                                <div className="flex items-center gap-2 text-brand-neon font-bold text-xs uppercase tracking-wider">
                                    <AlertCircle className="w-4 h-4 animate-bounce" />
                                    <span>ACM Distinguished Speaker Session</span>
                                </div>

                                <h3 className="text-2xl md:text-4xl font-display font-bold text-white tracking-tight leading-tight">
                                    <GradientText gradient="from-white via-white to-brand-neon">{dsp.title}</GradientText>
                                </h3>

                                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                                    {dsp.shortDesc}
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                    <div className="flex items-center gap-3 text-gray-400 text-sm bg-white/3 border border-white/5 px-4 py-2.5 rounded-xl">
                                        <Calendar className="w-5 h-5 text-brand-blue flex-shrink-0" />
                                        <span>{dsp.date}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-400 text-sm bg-white/3 border border-white/5 px-4 py-2.5 rounded-xl">
                                        <User className="w-5 h-5 text-brand-purple flex-shrink-0" />
                                        <span className="truncate">{dsp.speaker?.designation.split(",")[0]}</span>
                                    </div>
                                </div>

                                <div className="pt-4 flex flex-wrap items-center gap-4">
                                    <Link
                                        to={`/events?id=${dsp.id}`}
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-neon hover:bg-brand-cyan text-[#030014] font-semibold text-sm rounded-full transition-all duration-300 transform hover:scale-105 shadow-md shadow-brand-neon/10"
                                    >
                                        <span>View Event details</span>
                                        <ArrowUpRight className="w-4 h-4" />
                                    </Link>

                                    <a
                                        href="https://chat.whatsapp.com/sample-join-link"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-6 py-3 border border-white/10 hover:border-brand-neon/30 text-gray-300 hover:text-white text-sm font-medium rounded-full transition-all duration-300"
                                    >
                                        Register Now
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
