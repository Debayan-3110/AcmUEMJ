import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, X, ArrowUpRight, User, Tag } from "lucide-react";
import { GradientText } from "../components/ui/GradientText";
import { Card } from "../components/ui/Card";
import { eventsData } from "../data/events";
import type { EventItem } from "../data/events";

export const EventsPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [activeCategory, setActiveCategory] = useState<string>("All");
    const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

    const categories = ["All", "Hackathon", "Bootcamp", "Competition", "Workshop", "Seminar"];

    // Open modal if Event ID is specified in URL query params
    useEffect(() => {
        const eventId = searchParams.get("id");
        if (eventId) {
            const event = eventsData.find((e) => e.id === eventId);
            if (event) {
                setSelectedEvent(event);
            }
        } else {
            setSelectedEvent(null);
        }
    }, [searchParams]);

    const handleOpenEvent = (event: EventItem) => {
        setSearchParams({ id: event.id });
    };

    const handleCloseEvent = () => {
        setSearchParams({});
    };

    const filteredEvents = activeCategory === "All"
        ? eventsData
        : eventsData.filter((e) => e.category === activeCategory);

    const getCategoryColor = (category: string) => {
        switch (category) {
            case "Hackathon":
                return "bg-brand-blue/20 text-brand-blue border-brand-blue/30";
            case "Bootcamp":
                return "bg-brand-purple/20 text-brand-purple border-brand-purple/30";
            case "Competition":
                return "bg-orange-500/20 text-orange-400 border-orange-550/30";
            case "Workshop":
                return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
            default:
                return "bg-white/10 text-white border-white/20";
        }
    };

    return (
        <div className="min-h-screen bg-[#030014] text-white pt-28 pb-20 relative overflow-hidden">
            {/* Lights highlight */}
            <span className="absolute top-1/4 left-1/4 w-[500px] h-[300px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />
            <span className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs font-semibold tracking-wider text-brand-neon uppercase bg-brand-neon/10 px-3 py-1 rounded-full border border-brand-neon/20">
                        Resource Registry
                    </span>
                    <h1 className="mt-4 text-4xl md:text-6xl font-bold font-display tracking-tight text-white leading-tight">
                        Our <GradientText gradient="from-brand-blue via-brand-purple to-brand-neon" glow>Events & Timeline</GradientText>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-gray-400 text-sm md:text-base leading-relaxed">
                        Browse through our extensive roster of bootcamps, workshops, hackathons and speaker sessions. Click on any card for full reviews, highlights & statistics.
                    </p>
                </div>

                {/* Tab Filters */}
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

                {/* Listing Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredEvents.map((event) => (
                            <motion.div
                                key={event.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card
                                    onClick={() => handleOpenEvent(event)}
                                    className="h-full flex flex-col justify-between group h-[460px] pb-6"
                                >
                                    <div className="space-y-4">
                                        {/* Visual */}
                                        <div className="relative h-44 w-full rounded-xl overflow-hidden mb-4">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                            <span className={`absolute top-3 left-3 text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${getCategoryColor(event.category)}`}>
                                                {event.category}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-gray-500 text-xs">
                                            <Calendar className="w-4 h-4 text-brand-blue" />
                                            <span>{event.date}</span>
                                        </div>

                                        <h3 className="text-xl font-display font-bold text-white group-hover:text-brand-neon transition-colors duration-300 line-clamp-2">
                                            {event.title}
                                        </h3>

                                        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                                            {event.shortDesc}
                                        </p>
                                    </div>

                                    <div className="pt-6 border-t border-white/5 mt-auto flex items-center justify-between">
                                        <span className="text-xs font-semibold text-brand-neon group-hover:underline">
                                            View Details & Stats &rarr;
                                        </span>
                                        {event.isUpcoming && (
                                            <span className="text-[10px] text-[#030014] font-bold bg-brand-neon px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                                                Upcoming
                                            </span>
                                        )}
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Detailed Event Modal */}
                <AnimatePresence>
                    {selectedEvent && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030014]/90 backdrop-blur-md"
                            onClick={handleCloseEvent}
                        >
                            <motion.div
                                initial={{ scale: 0.95, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.95, y: 20 }}
                                className="bg-[#0b0826] border border-white/10 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative max-h-[85vh] overflow-y-auto"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Close Button */}
                                <button
                                    onClick={handleCloseEvent}
                                    className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 rounded-full text-gray-400 hover:text-white transition-colors z-20"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Cover Image */}
                                <div className="relative h-64 md:h-80 w-full">
                                    <img
                                        src={selectedEvent.image}
                                        alt={selectedEvent.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0826] via-transparent to-black/35" />
                                    <div className="absolute bottom-6 left-6 right-6">
                                        <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${getCategoryColor(selectedEvent.category)}`}>
                                            {selectedEvent.category}
                                        </span>
                                        <h2 className="text-2xl md:text-4xl font-display font-bold text-white mt-3">
                                            {selectedEvent.title}
                                        </h2>
                                    </div>
                                </div>

                                {/* Details Section */}
                                <div className="p-6 md:p-8 space-y-6">
                                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-5 h-5 text-brand-blue" />
                                            <span>{selectedEvent.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Tag className="w-5 h-5 text-brand-neon" />
                                            <span>{selectedEvent.category} Session</span>
                                        </div>
                                    </div>

                                    <hr className="border-white/5" />

                                    <div className="space-y-4">
                                        <h3 className="text-lg font-display font-medium text-white">Event Overview</h3>
                                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                                            {selectedEvent.longDesc}
                                        </p>
                                    </div>

                                    {/* Speaker Details */}
                                    {selectedEvent.speaker && (
                                        <div className="bg-white/3 border border-white/5 p-5 rounded-2xl space-y-4">
                                            <h4 className="text-xs font-bold text-brand-neon uppercase tracking-wider flex items-center gap-1.5">
                                                <User className="w-4 h-4" />
                                                <span>Keynote speaker details</span>
                                            </h4>
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={selectedEvent.speaker.image}
                                                    alt={selectedEvent.speaker.name}
                                                    className="w-14 h-14 rounded-xl object-cover border border-white/10"
                                                />
                                                <div>
                                                    <h5 className="text-white font-bold text-sm">{selectedEvent.speaker.name}</h5>
                                                    <p className="text-xs text-gray-400 leading-normal">{selectedEvent.speaker.designation}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Highlights Grid */}
                                    {selectedEvent.stats && (
                                        <div className="space-y-4">
                                            <h3 className="text-lg font-display font-medium text-white">Key Metrics & Highlights</h3>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                {selectedEvent.stats.map((stat) => (
                                                    <div key={stat.label} className="bg-white/2 border border-white/5 p-4 rounded-xl text-center">
                                                        <span className="block text-2xl font-bold bg-gradient-to-r from-brand-blue to-brand-neon bg-clip-text text-transparent mb-1">
                                                            {stat.value}
                                                        </span>
                                                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
                                                            {stat.label}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* WhatsApp Register Call */}
                                    <div className="pt-4 flex justify-end gap-4">
                                        <button
                                            onClick={handleCloseEvent}
                                            className="px-6 py-2.5 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white rounded-full text-sm font-semibold transition-colors"
                                        >
                                            Close details
                                        </button>
                                        {selectedEvent.isUpcoming ? (
                                            <a
                                                href="https://chat.whatsapp.com/sample-join-link"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-6 py-2.5 bg-brand-neon hover:bg-brand-cyan text-[#030014] font-bold rounded-full text-sm transition-all duration-300 shadow-md"
                                            >
                                                Register details
                                            </a>
                                        ) : (
                                            <a
                                                href="https://chat.whatsapp.com/sample-join-link"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-6 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full text-sm font-semibold transition-colors flex items-center gap-1"
                                            >
                                                <span>Join Community</span>
                                                <ArrowUpRight className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
export default EventsPage;
