import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { GradientText } from "../ui/GradientText";
import { eventsData } from "../../data/events";

export const Events: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === "left" ? scrollLeft - clientWidth * 0.75 : scrollLeft + clientWidth * 0.75;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case "Hackathon":
                return "from-brand-blue to-brand-neon text-white";
            case "Bootcamp":
                return "from-brand-purple to-brand-neon bg-gradient-to-r text-white";
            case "Competition":
                return "from-orange-500 to-amber-400 bg-gradient-to-r text-white";
            case "Workshop":
                return "from-emerald-500 to-teal-400 bg-gradient-to-r text-white";
            default:
                return "from-brand-blue to-brand-purple bg-gradient-to-r text-white";
        }
    };

    return (
        <section id="events" className="py-24 bg-[#030014] relative overflow-hidden">
            {/* Glow shapes */}
            <span className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-brand-neon/5 rounded-full blur-[100px] pointer-events-none" />
            <span className="absolute bottom-1/4 left-0 w-[450px] h-[450px] bg-brand-blue/5 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                    <div className="text-left">
                        <span className="text-xs font-semibold tracking-wider text-brand-neon uppercase bg-brand-neon/10 px-3 py-1 rounded-full border border-brand-neon/20">
                            Tech-Innovation events
                        </span>
                        <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
                            Our <GradientText gradient="from-brand-blue to-brand-neon" glow>Events & Activities</GradientText>
                        </h2>
                        <p className="mt-4 max-w-xl text-gray-400 text-sm md:text-base">
                            Discover the amazing events organized by ACM Student Chapter UEMJ representing modern computer science topics.
                        </p>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex gap-4 mt-6 md:mt-0 select-none">
                        <button
                            onClick={() => scroll("left")}
                            className="w-12 h-12 rounded-full flex items-center justify-center border border-white/10 hover:border-brand-neon/40 bg-white/3 hover:bg-brand-neon/10 text-gray-400 hover:text-brand-neon transition-all duration-300"
                            aria-label="Scroll left"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="w-12 h-12 rounded-full flex items-center justify-center border border-white/10 hover:border-brand-neon/40 bg-white/3 hover:bg-brand-neon/10 text-gray-400 hover:text-brand-neon transition-all duration-300"
                            aria-label="Scroll right"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Carousel Slider */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-8 pt-4 px-2"
                >
                    {eventsData.map((event) => (
                        <div
                            key={event.id}
                            className="snap-start shrink-0 w-[290px] sm:w-[350px] md:w-[400px] select-none"
                        >
                            {/* Event card with Tilt and Zoom hover elements */}
                            <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col justify-between group h-[480px]">
                                {/* Visual Image container */}
                                <div className="relative h-48 w-full overflow-hidden">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                    {/* Category Accent */}
                                    <span
                                        className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r ${getCategoryColor(
                                            event.category
                                        )}`}
                                    >
                                        {event.category}
                                    </span>

                                    {/* Visual Date Badge overlay */}
                                    <span className="absolute bottom-4 left-4 text-xs font-semibold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-md">
                                        {event.date}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div className="space-y-4">
                                        <h3 className="text-xl font-display font-bold text-white group-hover:text-brand-neon transition-colors duration-300 line-clamp-2">
                                            {event.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                                            {event.shortDesc}
                                        </p>
                                    </div>

                                    {/* Highlights/Stats */}
                                    {event.stats && (
                                        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5 mt-4">
                                            {event.stats.slice(0, 2).map((st) => (
                                                <div key={st.label}>
                                                    <span className="block text-[10px] uppercase text-gray-500">{st.label}</span>
                                                    <span className="text-xs font-semibold text-white">{st.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* View Details Link */}
                                    <div className="pt-6 mt-auto">
                                        <Link
                                            to={`/events?id=${event.id}`}
                                            className="inline-flex items-center gap-1.5 text-brand-neon text-sm font-semibold hover:gap-2.5 transition-all"
                                        >
                                            <span>View Details</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
