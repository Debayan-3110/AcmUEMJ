import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";

export const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-navbar py-3 shadow-lg" : "bg-transparent py-5"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3 group">
                        {/* Brand Logo of ACM UEMJ */}
                        <div className="relative w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                            <img src={`${import.meta.env.BASE_URL}acmlogo.png`} alt="ACM UEMJ logo" className="w-full h-full object-contain" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display font-bold text-white tracking-wide text-sm md:text-base leading-none group-hover:text-brand-neon transition-colors">
                                ACM UEMJ
                            </span>
                            <span className="text-[10px] text-gray-400 font-sans tracking-widest mt-0.5 uppercase">
                                Student Chapter
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav Items */}
                    <div className="hidden md:flex items-center gap-8">
                        {siteConfig.navigation.map((item) => {
                            const isActive = location.pathname === item.href;
                            return (
                                <Link
                                    key={item.label}
                                    to={item.href}
                                    className="relative text-sm font-sans tracking-wide py-2 text-gray-300 hover:text-white transition-colors duration-200"
                                >
                                    {item.label}
                                    {isActive && (
                                        <motion.span
                                            layoutId="activeNavLine"
                                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-blue to-brand-neon rounded-full"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Desktop CTA Button */}
                    <div className="hidden md:block">
                        <a
                            href={siteConfig.whatsappJoinGroup}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-brand-blue to-brand-purple hover:from-blue-600 hover:to-purple-600 rounded-full transition-all duration-300 shadow-md shadow-brand-blue/10 hover:shadow-brand-blue/30 group"
                        >
                            <span>Join Community</span>
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-gray-300 hover:text-white focus:outline-none"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Fullscreen Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-[#030014]/98 backdrop-blur-lg flex flex-col justify-center px-8 md:hidden"
                    >
                        <div className="flex flex-col gap-6 text-center">
                            {siteConfig.navigation.map((item, idx) => {
                                const isActive = location.pathname === item.href;
                                return (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.08 }}
                                    >
                                        <Link
                                            to={item.href}
                                            className={`text-2xl font-display font-semibold transition-colors ${isActive ? "text-brand-neon bg-clip-text" : "text-gray-300 hover:text-white"
                                                }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: siteConfig.navigation.length * 0.08 }}
                                className="mt-6 flex justify-center"
                            >
                                <a
                                    href={siteConfig.whatsappJoinGroup}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-brand-blue to-brand-neon text-white font-medium rounded-full shadow-lg"
                                >
                                    <span>Join Our Community</span>
                                    <ArrowUpRight className="w-5 h-5" />
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
