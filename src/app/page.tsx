"use client";

import { Hero } from "@/components/Hero";
import { FeatureCard } from "@/components/FeatureCard";
import { SearchForm } from "@/components/SearchForm";
import { BrainCircuit, CalendarCheck, MessageSquare, Video } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleSearch = (symptoms: string, city: string, consultationType: string, specialization: string) => {
    const params = new URLSearchParams({
      symptoms,
      city,
      consultationType,
      specialization
    });
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      <div className="container mx-auto px-4 -mt-16 relative z-10">
        <SearchForm onSearch={handleSearch} />
      </div>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our intelligent system makes healthcare accessible, fast, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              title="1. AI Doctor Matching"
              description="Enter your symptoms and let our AI suggest the most relevant specialists near you."
              icon={<BrainCircuit className="w-6 h-6" />}
            />
            <FeatureCard
              title="2. Smart Appointment Booking"
              description="Book an appointment instantly without waiting on hold."
              icon={<CalendarCheck className="w-6 h-6" />}
            />
            <FeatureCard
              title="3. Automated Chatbot"
              description="If the doctor is busy, our AI assistant collects your details and notifies them."
              icon={<MessageSquare className="w-6 h-6" />}
            />
            <FeatureCard
              title="4. Online & Physical"
              description="Choose between convenient video consultations or in-person clinic visits."
              icon={<Video className="w-6 h-6" />}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
