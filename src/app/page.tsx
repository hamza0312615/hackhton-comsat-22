"use client";

import { Hero } from "@/components/Hero";
import { FeatureCard } from "@/components/FeatureCard";
import { SearchForm } from "@/components/SearchForm";
import { BrainCircuit, CalendarCheck, MessageSquare, Video, ShieldCheck, HeartPulse, Activity } from "lucide-react";
import { useRouter } from "next/navigation";
import { HomeChatbot } from "@/components/HomeChatbot";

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
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our intelligent system makes healthcare accessible, fast, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              title="1. AI Matching"
              description="Enter your symptoms and let our AI suggest the most relevant specialists near you."
              icon={<BrainCircuit className="w-6 h-6" />}
            />
            <FeatureCard
              title="2. Instant Booking"
              description="Book an appointment instantly without waiting on hold."
              icon={<CalendarCheck className="w-6 h-6" />}
            />
            <FeatureCard
              title="3. AI Chatbot"
              description="If the doctor is busy, our AI assistant collects your details and notifies them."
              icon={<MessageSquare className="w-6 h-6" />}
            />
            <FeatureCard
              title="4. Flexible Visits"
              description="Choose between convenient video consultations or in-person clinic visits."
              icon={<Video className="w-6 h-6" />}
            />
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-20 bg-slate-900 text-white border-y border-slate-800">
          <div className="container mx-auto px-4">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-800">
                <div>
                   <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">10k+</div>
                   <div className="text-slate-400 font-medium">Happy Patients</div>
                </div>
                <div>
                   <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">500+</div>
                   <div className="text-slate-400 font-medium">Verified Doctors</div>
                </div>
                <div>
                   <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">50+</div>
                   <div className="text-slate-400 font-medium">Cities Covered</div>
                </div>
                <div>
                   <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">24/7</div>
                   <div className="text-slate-400 font-medium">AI Support</div>
                </div>
             </div>
          </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 text-center">
             <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-16">Why Choose Smart Doctor Connect?</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
                 <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
                       <ShieldCheck className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Verified Professionals</h3>
                    <p className="text-slate-600 leading-relaxed">Every doctor on our platform is thoroughly vetted and verified to ensure you receive the highest quality of care.</p>
                 </div>
                 <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
                       <Activity className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Instant AI Routing</h3>
                    <p className="text-slate-600 leading-relaxed">Don&apos;t guess what kind of doctor you need. Our AI understands your symptoms and connects you to the right specialist instantly.</p>
                 </div>
                 <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
                       <HeartPulse className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Patient-First Care</h3>
                    <p className="text-slate-600 leading-relaxed">From automated chatbots collecting your details to seamless booking, we put your health and convenience first.</p>
                 </div>
             </div>
          </div>
      </section>

      <HomeChatbot />
    </div>
  );
}
