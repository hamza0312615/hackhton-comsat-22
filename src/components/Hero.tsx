import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-24 pb-32">
      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-600 mb-8">
          <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
          AI-Powered Doctor Discovery
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
          Find the right doctor in Pakistan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">instantly using AI</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          No more waiting or guessing. Enter your symptoms and let our AI match you with the best available specialists for online or physical consultations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/search" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-200">
            <Search className="mr-2 h-5 w-5" />
            Find a Doctor
          </Link>
          <Link href="/about" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-slate-700 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-all">
            View Demo <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
