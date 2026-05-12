import Link from "next/link";
import { ArrowRight, Code } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
         <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-600 mb-6 font-semibold">
          Hackathon Project
        </div>

        <h1 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
           Smart Doctor Connect AI
        </h1>

        <div className="prose prose-slate prose-lg max-w-none">
          <p className="text-xl text-slate-600 leading-relaxed mb-8">
            In Pakistan, finding the right doctor quickly is a major challenge. Patients struggle with discovering specialists, checking real-time availability, and booking appointments efficiently. <strong>Smart Doctor Connect AI</strong> solves this by bridging the gap between patients and doctors through an intelligent, automated platform.
          </p>

          <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4 border-b pb-2">The Problem</h3>
          <ul className="space-y-2 text-slate-600 mb-8 list-disc pl-5">
             <li>No centralized, reliable directory of doctors with real-time availability.</li>
             <li>Patients often don&apos;t know which specialist to see for specific symptoms.</li>
             <li>Booking appointments involves long waits on phone calls.</li>
             <li>Doctors lose patients when they are busy and cannot answer queries.</li>
          </ul>

          <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4 border-b pb-2">Our Solution</h3>
          <p className="text-slate-600 mb-4">
             We built a centralized web application that allows patients to search for doctors using natural language symptoms. Our AI recommendation engine:
          </p>
          <ol className="space-y-3 text-slate-600 mb-8 list-decimal pl-5">
             <li><strong>Matches Symptoms:</strong> Analyzes symptoms to suggest the correct medical specialization.</li>
             <li><strong>Ranks Doctors:</strong> Uses a proprietary algorithm to score doctors based on location, availability, rating, and consultation type.</li>
             <li><strong>Automates Leads:</strong> If a doctor is busy, an AI chatbot automatically collects the patient&apos;s details and saves them as a lead in the dashboard, ensuring no patient is missed.</li>
             <li><strong>Dashboard Management:</strong> Provides a comprehensive dashboard for doctors to manage appointments, chatbot leads, and their real-time availability status.</li>
          </ol>

          <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4 border-b pb-2">Tech Stack</h3>
          <div className="flex flex-wrap gap-3 mb-8">
             <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-700 flex items-center gap-2"><Code className="w-4 h-4"/> Next.js 14 (App Router)</span>
             <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-700 flex items-center gap-2"><Code className="w-4 h-4"/> TypeScript</span>
             <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-700 flex items-center gap-2"><Code className="w-4 h-4"/> Tailwind CSS</span>
             <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-700 flex items-center gap-2"><Code className="w-4 h-4"/> LocalStorage (Mock DB)</span>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
           <Link href="/search" className="flex-1 bg-blue-600 text-white text-center font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              Try the Demo <ArrowRight className="w-5 h-5" />
           </Link>
           <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex-1 bg-slate-900 text-white text-center font-bold py-4 rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
              <Code className="w-5 h-5" /> View Source Code
           </a>
        </div>
      </div>
    </div>
  );
}
