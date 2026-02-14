import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google"; // Using Orbitron for futuristic headings
import "./globals.css";
import { JsonLd } from "@/components/seo/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron", // Custom variable for usage in Tailwind/CSS
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Swaram Academy | Futuristic & Personalized Education",
    template: "%s | Swaram Academy",
  },
  description:
    "Join Swaram Academy for JEE, NEET, and Board exam coaching. Experience a futuristic learning environment with personalized guidance.",
  keywords: ["JEE", "NEET", "BITSAT", "Coaching", "Swaram Academy", "Education"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://swaramacademy.in",
    siteName: "Swaram Academy",
    images: [
      {
        url: "https://swaramacademy.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Swaram Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@swaramacademy",
    creator: "@swaramacademy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased text-foreground bg-background selection:bg-blue-600 selection:text-white" suppressHydrationWarning>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
