import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Users, Target, BookCheck } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-orbitron text-center mb-8">
                        About <span className="text-primary">Swaram Academy</span>
                    </h1>
                    <p className="text-lg text-gray-400 text-center max-w-3xl mx-auto leading-relaxed">
                        We are a team of passionate educators dedicated to transforming the way students prepare for competitive exams.
                        Our mission is to empower every student with the tools, strategy, and mindset needed to achieve their academic dreams.
                    </p>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-20 bg-zinc-900/30">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: Target,
                                title: "Our Mission",
                                desc: "To provide accessible, high-quality education that bridges the gap between potential and performance.",
                            },
                            {
                                icon: BookCheck,
                                title: "Teaching Philosophy",
                                desc: "We believe in concept mastery over rote learning. Our 'Learn-Practice-Test-Analyze' loop ensures continuous improvement.",
                            },
                            {
                                icon: Users,
                                title: "Student-Centric",
                                desc: "Every student is unique. Our personalized mentoring focuses on individual strengths and improvement areas.",
                            },
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                                    <item.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-4 font-orbitron">{item.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats/CTA could go here */}

            <Footer />
        </main>
    );
}
