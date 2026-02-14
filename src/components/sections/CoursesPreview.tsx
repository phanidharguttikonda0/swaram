"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";

export function CoursesPreview() {
    const courses = [
        {
            title: "JEE Main & Advanced",
            description: " comprehensive coaching for engineering aspirants targeting IITs and NITs.",
        },
        {
            title: "NEET (UG)",
            description: "Specialized training for medical aspirants with focus on NCERT mastery.",
        },
        {
            title: "Foundation (8-10)",
            description: "Build a strong base in Maths & Science for future competitive exams.",
        },
    ];

    return (
        <section className="py-20 bg-zinc-900/30 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold font-orbitron text-white mb-4">
                            Our <span className="text-primary">Courses</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl">
                            Meticulously designed curriculum to ensure concept clarity and exam readiness.
                        </p>
                    </div>
                    <Link href="/courses">
                        <Button variant="outline" className="group">
                            View All Courses
                            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {courses.map((course, index) => (
                        <div
                            key={index}
                            className="glass-card relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <BookOpen className="w-24 h-24 text-primary" />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4 font-orbitron relative z-10">
                                {course.title}
                            </h3>
                            <p className="text-gray-400 mb-6 relative z-10">
                                {course.description}
                            </p>
                            <Link href="/courses" className="text-primary hover:text-white text-sm font-medium flex items-center relative z-10 transition-colors">
                                Learn more <ArrowRight className="ml-1 w-3 h-3" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
