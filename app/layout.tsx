import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "The Execution Academy (TEA) | Best Software Engineering Training in Bhubaneswar",
  description: "Transform from a graduate of any background (BCA, BSc, BTech, MCA, etc.) to a job-ready Software Engineer in 4 months. Practical training by MNC mentors, real-world projects, QA automation, Full Stack web development, and 100% placement support in Bhubaneswar, Odisha.",
  keywords: [
    "Software Training Institute in Bhubaneswar",
    "QA Automation Training Odisha",
    "Full Stack Development Training Odisha",
    "Software Testing Course Bhubaneswar",
    "Placement Oriented IT Training",
    "BTech MCA BCA IT jobs training",
    "The Execution Academy",
    "TEA Bhubaneswar"
  ],
  authors: [{ name: "The Execution Academy" }],
  openGraph: {
    title: "The Execution Academy (TEA) | From Graduate to Software Engineer",
    description: "Learn directly from MNC professionals. Full Stack Web Development and QA Automation tracks with placement support.",
    url: "https://theexecutionacademy.com",
    siteName: "The Execution Academy",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200&h=630",
        width: 1200,
        height: 630,
        alt: "The Execution Academy TEA"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "The Execution Academy (TEA) | From Graduate to Software Engineer",
    description: "Job-oriented Software Engineering coaching in Bhubaneswar. Code, Test, Deploy, and get hired.",
    images: ["https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200&h=630"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-dark-bg text-white font-sans antialiased min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow pt-24">{children}</main>
        <FloatingWhatsApp />
        <Footer />
      </body>
    </html>
  );
}