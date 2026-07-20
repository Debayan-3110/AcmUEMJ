import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Users, Terminal, GraduationCap, CheckCircle } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { Card } from "../ui/Card";
import { statsData } from "../../data/stats";

export const About: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
    };

    const activities = [
        {
            name: "AceHack 4.0",
            desc: "36-hr hackathon, 5000+ registrations, 800+ in-person hackers, 50+ cities.",
        },
        {
            name: "HackUEM 4.0",
            desc: "12-hr Algorand blockchain hackathon with 350+ developers.",
        },
        {
            name: "Stacks Fullstack Bootcamp",
            desc: "Web3/Bitcoin smart contract training with 150+ students.",
        },
        {
            name: "Logic Ladder Coding Competition",
            desc: "Competitive programming algorithms and data structures contest.",
        },
        {
            name: "Git & GitHub Workshops",
            desc: "Version control hands-on sessions for 250+ engineering learners.",
        },
        {
            name: "Distinguished Speaker Sessions",
            desc: "Expert talks featuring IIT Delhi Faculty and industry leaders.",
        },
        {
            name: "Flutter & ML Workshop",
            desc: "On-device Machine Learning integration using Google Flutter.",
        },
    ];

    return (
        <section id="about" className="py-24 bg-[#030014] relative overflow-hidden">
            {/* Background spotlights */}
            <span className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
            <span className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6">
                <SectionHeading
                    title="About Our"
                    gradientTitle="Community"
                    subtitle="Discover the pillars of computing education, academic leadership, and high-octane engineering events."
                />

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
                >
                    {/* About ACM Global */}
                    <motion.div variants={itemVariants}>
                        <Card className="h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue mb-6">
                                    <BookOpen className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-display font-bold text-white mb-4">
                                    Association for Computing Machinery
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    As the world's largest educational and scientific computing society, ACM delivers resources that advance computing as a science and a profession. ACM provides the premier Digital Library, journals, conferences, and publications that benefit society global professional body.
                                </p>
                            </div>
                            <div className="text-xs text-gray-500 font-semibold tracking-wider uppercase flex items-center gap-1.5 mt-auto">
                                <CheckCircle className="w-4 h-4 text-brand-neon" />
                                <span>Global Scientific Body</span>
                            </div>
                        </Card>
                    </motion.div>

                    {/* About ACM UEMJ Student Chapter */}
                    <motion.div variants={itemVariants} className="lg:col-span-1">
                        <Card className="h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-brand-purple mb-6">
                                    <Terminal className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-display font-bold text-white mb-4">
                                    ACM UEMJ Student Chapter
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    Driving UEM Jaipur's technical ecosystem since inception. Serving as a launchpad for developers, UI designers, and crypto enthusiasts. We organize hackathons, coding contests, and bootcamps to facilitate high-impact computing skills.
                                </p>
                                <div className="space-y-3">
                                    {activities.slice(0, 3).map((act) => (
                                        <div key={act.name} className="flex items-start gap-2.5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-neon shrink-0 mt-2" />
                                            <div className="text-xs">
                                                <strong className="text-white">{act.name}:</strong>{" "}
                                                <span className="text-gray-400">{act.desc.split(",")[0]}</span>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="text-xs text-brand-neon hover:underline hover:cursor-pointer mt-2 pl-4">
                                        + and {activities.length - 3} other flagship initiatives
                                    </div>
                                </div>
                            </div>
                            <div className="text-xs text-gray-500 font-semibold tracking-wider uppercase flex items-center gap-1.5 mt-6">
                                <Users className="w-4 h-4 text-brand-blue" />
                                <span>Vibrant Learning Culture</span>
                            </div>
                        </Card>
                    </motion.div>

                    {/* About UEM Jaipur */}
                    <motion.div variants={itemVariants}>
                        <Card className="h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-neon/10 border border-brand-neon/20 text-brand-neon mb-6">
                                    <GraduationCap className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-display font-bold text-white mb-4">
                                    University of Engineering & Management, Jaipur
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    Established in 2012, UEM Jaipur is highly ranked and AICTE mentored. With a world-class 32-acre smart campus, it is ranked #1 in North India by MoE and hosts a global alumni network across leading multinatonals.
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 border border-white/5 rounded-xl p-3">
                                        <span className="block text-[10px] uppercase text-gray-500">Highest Salary</span>
                                        <span className="text-sm font-semibold text-white">₹72 LPA</span>
                                    </div>
                                    <div className="bg-white/5 border border-white/5 rounded-xl p-3">
                                        <span className="block text-[10px] uppercase text-gray-500">Mentorship</span>
                                        <span className="text-sm font-semibold text-white">AICTE Buddy</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-xs text-gray-500 font-semibold tracking-wider uppercase flex items-center gap-1.5 mt-6">
                                <Award className="w-4 h-4 text-brand-purple" />
                                <span>Top Ranked University</span>
                            </div>
                        </Card>
                    </motion.div>
                </motion.div>

                {/* Counter Stats Section */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 pt-12 border-t border-white/5"
                >
                    {statsData.map((stat) => (
                        <motion.div
                            key={stat.id}
                            variants={itemVariants}
                            className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/2"
                        >
                            <div className="text-2xl md:text-3xl font-display font-bold bg-gradient-to-r from-brand-blue to-brand-neon bg-clip-text text-transparent mb-1">
                                {stat.id === "highest-package" || stat.id === "average-package" ? "₹" : ""}
                                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <span className="text-xs font-semibold text-white tracking-wide mb-1">
                                {stat.label}
                            </span>
                            <p className="text-[10px] text-gray-500 leading-normal max-w-[120px]">
                                {stat.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
