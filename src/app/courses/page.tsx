import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const courses = [
    {
        category: "Engineering",
        items: [
            {
                title: "JEE Main + Advanced",
                duration: "2 Year Program (Class 11-12)",
                features: ["In-depth Concept Building", "Daily Practice Papers", "All India Test Series", "Doubt Clearing Sessions"],
            },
            {
                title: "JEET Main / BITSAT",
                duration: "1 Year Dropper / Crash Course",
                features: ["Intensive Revision", "Mock Tests", "Time Management Tricks", "Previous Year Papers Analysis"],
            },
        ],
    },
    {
        category: "Medical",
        items: [
            {
                title: "NEET (UG) Long Term",
                duration: "2 Year Program",
                features: ["NCERT Line-by-Line", "Biology Memorization Techniques", "Physics Numerical Drills", "Chemistry Reaction Mechanisms"],
            },
            {
                title: "NEET Short Term",
                duration: "Crash Course",
                features: ["High Yield Topics", "Daily Mock Tests", "Error Analysis", "Rank Booster Sessions"],
            },
        ],
    },
    {
        category: "Foundation",
        items: [
            {
                title: "Foundation Class 8-10",
                duration: "1 Year Program",
                features: ["Math & Science Olympiad Prep", "Logical Reasoning", "School Syllabus Coverage", "Strong Basics for JEE/NEET"],
            },
        ],
    },
];

export default function CoursesPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <section className="pt-32 pb-20">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-4xl md:text-6xl font-bold font-orbitron text-center mb-16">
                        Our <span className="text-primary">Curriculum</span>
                    </h1>

                    <div className="space-y-20">
                        {courses.map((section, idx) => (
                            <div key={idx}>
                                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 border-l-4 border-primary pl-4 font-orbitron">
                                    {section.category}
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {section.items.map((course, cIdx) => (
                                        <div key={cIdx} className="glass-card hover:bg-white/5 transition-colors group">
                                            <div className="flex justify-between items-start mb-4">
                                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                                                    {course.title}
                                                </h3>
                                                <span className="text-xs font-medium px-2 py-1 rounded bg-primary/20 text-primary border border-primary/30">
                                                    {course.duration}
                                                </span>
                                            </div>

                                            <ul className="space-y-3 mb-8">
                                                {course.features.map((feature, fIdx) => (
                                                    <li key={fIdx} className="flex items-start gap-3">
                                                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                                                        <span className="text-gray-400 text-sm">{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <Link href="/contact" className="block">
                                                <Button className="w-full" variant="outline">Enquire Now</Button>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
