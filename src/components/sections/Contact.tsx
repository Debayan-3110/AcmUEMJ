import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "../ui/Card";
import { GradientText } from "../ui/GradientText";
import { siteConfig } from "../../data/siteConfig";

const contactFormSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Invalid email address." }),
    subject: z.string().min(4, { message: "Subject must be at least 4 characters." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export const Contact: React.FC = () => {
    const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
    });

    const onSubmit = async (data: ContactFormValues) => {
        setIsSubmitting(true);
        // Simulate API request call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Submitted Form Data Successfully:", data);
        setIsSubmitting(false);
        setIsSubmitSuccess(true);
        reset();

        // Auto clear success indicator after 5 seconds
        setTimeout(() => {
            setIsSubmitSuccess(false);
        }, 5000);
    };

    return (
        <section id="contact" className="py-24 bg-[#030014] relative overflow-hidden">
            {/* Background radial highlight */}
            <span className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
            <span className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-xs font-semibold tracking-wider text-brand-neon uppercase bg-brand-neon/10 px-3 py-1 rounded-full border border-brand-neon/20">
                        Reach Out
                    </span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
                        Connect With <GradientText gradient="from-brand-blue via-brand-purple to-brand-neon" glow>Our Team</GradientText>
                    </h2>
                    <p className="mt-4 max-w-xl mx-auto text-gray-400 text-sm md:text-base">
                        Have questions about events, workshops, or membership? Fill out the form or use our direct contact info.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* Info Details & Map (Left Col) */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                        <Card className="flex-1 flex flex-col gap-6">
                            <h3 className="text-xl font-display font-bold text-white mb-2">
                                Contact Information
                            </h3>

                            <div className="space-y-5">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-500 font-sans">Office Address</span>
                                        <span className="text-sm text-gray-300 leading-normal">{siteConfig.socials.address}</span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-500 font-sans">Email Address</span>
                                        <a href={`mailto:${siteConfig.socials.email}`} className="text-sm text-brand-neon hover:underline">
                                            {siteConfig.socials.email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-brand-neon/10 border border-brand-neon/20 flex items-center justify-center text-brand-neon shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-500 font-sans">Phone Helpline</span>
                                        <span className="block text-sm text-gray-300">{siteConfig.socials.phone1}</span>
                                        <span className="block text-sm text-gray-300">{siteConfig.socials.phone2}</span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-500 font-sans">Working Hours</span>
                                        <span className="text-sm text-gray-300">{siteConfig.socials.officeHours}</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Google Map Box */}
                        <div className="h-60 rounded-2xl overflow-hidden border border-white/5 shadow-inner relative">
                            <iframe
                                title="University of Engineering and Management (UEM) Jaipur Location Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.9208076644265!2d75.76569117624131!3d27.15873994975549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396cffd14df9be05%3A0xe54d3cd2fd110c95!2sUniversity%20of%20Engineering%20%26%20Management%20(UEM)%2C%20Jaipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                className="w-full h-full border-none"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Input Form (Right Col) */}
                    <div className="lg:col-span-7">
                        <Card className="h-full flex flex-col justify-center">
                            <h3 className="text-xl font-display font-bold text-white mb-6">
                                Send Us a Message
                            </h3>

                            {isSubmitSuccess ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-10 text-center space-y-4"
                                >
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                                        <CheckCircle2 className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-lg font-bold text-white">Message Transmitted!</h4>
                                    <p className="text-sm text-gray-400 max-w-sm">
                                        Thank you for writing. Some of our ACM UEMJ chapter leads will review and respond back to you shortly.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Name input */}
                                        <div className="space-y-1.5">
                                            <label htmlFor="name" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide">
                                                Your Name
                                            </label>
                                            <input
                                                id="name"
                                                type="text"
                                                placeholder="e.g. Rahul Sen"
                                                className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-neon focus:border-transparent ${errors.name ? "border-rose-500/50" : "border-white/10"
                                                    }`}
                                                {...register("name")}
                                            />
                                            {errors.name && (
                                                <span className="text-[11px] text-rose-500">{errors.name.message}</span>
                                            )}
                                        </div>

                                        {/* Email input */}
                                        <div className="space-y-1.5">
                                            <label htmlFor="email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide">
                                                Your Email
                                            </label>
                                            <input
                                                id="email"
                                                type="email"
                                                placeholder="e.g. rahul@example.com"
                                                className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-neon focus:border-transparent ${errors.email ? "border-rose-500/50" : "border-white/10"
                                                    }`}
                                                {...register("email")}
                                            />
                                            {errors.email && (
                                                <span className="text-[11px] text-rose-500">{errors.email.message}</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Subject input */}
                                    <div className="space-y-1.5">
                                        <label htmlFor="subject" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide">
                                            Message Subject
                                        </label>
                                        <input
                                            id="subject"
                                            type="text"
                                            placeholder="e.g. Workshop Registration Query"
                                            className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-neon focus:border-transparent ${errors.subject ? "border-rose-500/50" : "border-white/10"
                                                }`}
                                            {...register("subject")}
                                        />
                                        {errors.subject && (
                                            <span className="text-[11px] text-rose-500">{errors.subject.message}</span>
                                        )}
                                    </div>

                                    {/* Message message */}
                                    <div className="space-y-1.5">
                                        <label htmlFor="message" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide">
                                            Your Message
                                        </label>
                                        <textarea
                                            id="message"
                                            rows={5}
                                            placeholder="Write your suggestions, queries or internship questions..."
                                            className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-neon focus:border-transparent resize-none ${errors.message ? "border-rose-500/50" : "border-white/10"
                                                }`}
                                            {...register("message")}
                                        ></textarea>
                                        {errors.message && (
                                            <span className="text-[11px] text-rose-500">{errors.message.message}</span>
                                        )}
                                    </div>

                                    {/* Submit button */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-neon hover:from-blue-600 hover:to-neon text-white font-semibold rounded-xl text-sm transition-all duration-300 disabled:opacity-50"
                                    >
                                        <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
                                        <Send className={`w-4 h-4 ${isSubmitting ? "animate-pulse" : ""}`} />
                                    </button>
                                </form>
                            )}
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};
