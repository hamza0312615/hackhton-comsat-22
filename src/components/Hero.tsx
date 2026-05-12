import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-blue-50 pt-28 pb-40">

      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-indigo-400/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center rounded-full border border-blue-200 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-blue-700 mb-8 shadow-sm">
          <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600 mr-2.5 animate-pulse"></span>
          AI-Powered Doctor Discovery
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 max-w-5xl mx-auto leading-[1.15]">
          Find the right doctor in Pakistan <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">instantly using AI</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
          No more waiting or guessing. Enter your symptoms and let our AI match you with the best available specialists for online or physical consultations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-5">
          <Link href="/search" className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 hover:-translate-y-1 transition-all shadow-xl hover:shadow-2xl shadow-blue-200">
            <Search className="mr-2 h-6 w-6" />
            Find a Doctor Now
          </Link>
          <Link href="/about" className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-slate-700 bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md">
            How it Works <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </div>
    </div>
  );
}
