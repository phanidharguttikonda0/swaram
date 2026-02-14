"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    course: z.string().min(1, "Please select a course"),
    message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error("Failed to send message");

            setSubmitStatus("success");
            reset();
        } catch (error) {
            console.error(error);
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setSubmitStatus("idle"), 5000);
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <section className="pt-32 pb-20 relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,243,255,0.1),transparent_40%)]" />

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-6">
                            Get in <span className="text-primary">Touch</span>
                        </h1>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Ready to start your journey with Swaram Academy? Fill out the form below or reach us directly.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="glass-card p-8 hover:bg-white/5 transition-colors">
                                <h3 className="text-2xl font-bold font-orbitron text-white mb-6">Contact Details</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                            <MapPin className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white">Address</p>
                                            <p className="text-gray-400">123 Education Lane, Knowledge City, Hyderabad, Telangana 500081</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                            <Phone className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white">Phone</p>
                                            <p className="text-gray-400">+91 98765 43210</p>
                                            <p className="text-gray-500 text-sm">Mon - Sat: 9:00 AM - 8:00 PM</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                            <Mail className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white">Email</p>
                                            <a href="mailto:swaram@swaramacademy.in" className="text-gray-400 hover:text-primary transition-colors">
                                                swaram@swaramacademy.in
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="glass-card h-64 flex items-center justify-center text-gray-500">
                                <p>Google Maps Embed Placeholder</p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-card p-8 border-primary/20 shadow-[0_0_30px_rgba(0,243,255,0.05)]"
                        >
                            <h3 className="text-2xl font-bold font-orbitron text-white mb-6">Send a Message</h3>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Name</label>
                                        <input
                                            {...register("name")}
                                            className="w-full bg-black/50 border border-white/10 rounded-md p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                            placeholder="John Doe"
                                        />
                                        {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Phone</label>
                                        <input
                                            {...register("phone")}
                                            className="w-full bg-black/50 border border-white/10 rounded-md p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                            placeholder="+91 9876543210"
                                        />
                                        {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Email</label>
                                    <input
                                        {...register("email")}
                                        type="email"
                                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        placeholder="john@example.com"
                                    />
                                    {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Course Interest</label>
                                    <select
                                        {...register("course")}
                                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
                                    >
                                        <option value="" className="bg-black text-gray-500">Select a course...</option>
                                        <option value="JEE" className="bg-black">JEE Main & Advanced</option>
                                        <option value="NEET" className="bg-black">NEET (UG)</option>
                                        <option value="Foundation" className="bg-black">Foundation (8-10)</option>
                                        <option value="Boards" className="bg-black">Board Exams (11-12)</option>
                                    </select>
                                    {errors.course && <p className="text-red-500 text-xs">{errors.course.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Message</label>
                                    <textarea
                                        {...register("message")}
                                        rows={4}
                                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                                        placeholder="How can we help you?"
                                    />
                                </div>

                                <Button type="submit" className="w-full" disabled={isSubmitting} variant="neon">
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>

                                {submitStatus === "success" && (
                                    <p className="text-green-500 text-center text-sm bg-green-500/10 p-2 rounded">
                                        Message sent successfully! We'll get back to you soon.
                                    </p>
                                )}
                                {submitStatus === "error" && (
                                    <p className="text-red-500 text-center text-sm bg-red-500/10 p-2 rounded">
                                        Something went wrong. Please try again later.
                                    </p>
                                )}
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
