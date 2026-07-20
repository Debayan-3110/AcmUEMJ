import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/5 bg-[#030014] pt-16 pb-8 overflow-hidden">
            {/* Background radial highlight */}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                {/* Info Col */}
                <div className="md:col-span-2">
                    <Link to="/" className="flex items-center gap-3 mb-6">
                        {/* Brand Logo of ACM UEMJ */}
                        <div className="relative w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                            <img src={`${import.meta.env.BASE_URL}acmlogo.png`} alt="ACM UEMJ logo" className="w-full h-full object-contain" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display font-bold text-white tracking-wide text-sm md:text-base leading-none">
                                ACM UEMJ
                            </span>
                            <span className="text-[10px] text-gray-400 font-sans tracking-widest mt-0.5 uppercase">
                                Student Chapter
                            </span>
                        </div>
                    </Link>
                    <p className="text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">
                        Leading computed tech community at UEM Jaipur. Empowering students with community events, high-impact workshops, global network connection, and hands-on professional learning paths.
                    </p>
                    <div className="flex gap-4">
                        <a
                            href={siteConfig.socials.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-brand-neon/10 hover:text-brand-neon text-gray-400 border border-white/10 hover:border-brand-neon/20 transition-all duration-300"
                            aria-label="Instagram"
                        >
                            <Instagram className="w-4.5 h-4.5" />
                        </a>
                        <a
                            href={siteConfig.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-brand-blue/10 hover:text-brand-blue text-gray-400 border border-white/10 hover:border-brand-blue/20 transition-all duration-300"
                            aria-label="LinkedIn"
                        >
                            <Linkedin className="w-4.5 h-4.5" />
                        </a>
                        <a
                            href={siteConfig.socials.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-blue-600/10 hover:text-blue-500 text-gray-400 border border-white/10 hover:border-blue-500/20 transition-all duration-300"
                            aria-label="Facebook"
                        >
                            <Facebook className="w-4.5 h-4.5" />
                        </a>
                    </div>
                </div>

                {/* Quick Links Col */}
                <div>
                    <h4 className="text-white font-display font-semibold text-sm uppercase tracking-wider mb-6">
                        Quick Links
                    </h4>
                    <ul className="space-y-4 text-sm">
                        {siteConfig.navigation.map((item) => (
                            <li key={item.label}>
                                <Link
                                    to={item.href}
                                    className="text-gray-400 hover:text-brand-neon transition-colors duration-200"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a
                                href={siteConfig.whatsappJoinGroup}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-brand-neon transition-colors duration-200"
                            >
                                Join WhatsApp
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contact Info Col */}
                <div>
                    <h4 className="text-white font-display font-semibold text-sm uppercase tracking-wider mb-6">
                        Get in touch
                    </h4>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-brand-neon shrink-0 mt-0.5" />
                            <span className="leading-relaxed text-xs">{siteConfig.socials.address}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-brand-blue shrink-0" />
                            <a
                                href={`mailto:${siteConfig.socials.email}`}
                                className="hover:text-brand-blue transition-colors text-xs"
                            >
                                {siteConfig.socials.email}
                            </a>
                        </li>
                        <li className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-brand-purple shrink-0 mt-0.5" />
                            <div className="flex flex-col gap-1 text-xs">
                                <span>{siteConfig.socials.phone1}</span>
                                <span>{siteConfig.socials.phone2}</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-500 text-xs text-center md:text-left">
                    &copy; {currentYear} ACM UEMJ Student Chapter. All rights reserved. Registered under global Association for Computing Machinery.
                </p>
                <p className="text-gray-600 text-[10px] tracking-wide text-center md:text-right">
                    Designed & Rebuilt for 2026 Innovation Excellence.
                </p>
            </div>
        </footer>
    );
};
