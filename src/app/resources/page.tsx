import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FileText, Video, PenTool, Lock } from "lucide-react";

export default function ResourcesPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <section className="pt-32 pb-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-8">
                        Learning <span className="text-primary">Resources</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto mb-16">
                        Access chapter-wise notes, video lectures, and assignments.
                        <span className="block mt-2 text-primary text-sm">* Some resources are restricted to enrolled students.</span>
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            { icon: FileText, title: "Study Material", count: "500+ Docs" },
                            { icon: Video, title: "Video Lectures", count: "200+ Hours" },
                            { icon: PenTool, title: "Practice Tests", count: "100+ Tests" },
                        ].map((item, i) => (
                            <div key={i} className="glass-card flex flex-col items-center p-8">
                                <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4">
                                    <item.icon className="w-8 h-8 text-gray-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-primary font-medium mb-6">{item.count}</p>

                                <div className="relative w-full p-4 bg-black/50 rounded-lg border border-white/5">
                                    <Lock className="w-4 h-4 text-gray-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                    <span className="text-xs text-gray-600 block text-center blur-sm select-none">
                                        Student Access Only
                                    </span>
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
