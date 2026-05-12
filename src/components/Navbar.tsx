import Link from "next/link";
import { Activity } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-blue-600">
          <Activity className="h-6 w-6" />
          <span className="font-bold text-xl tracking-tight">Smart Doctor Connect</span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          <Link href="/search" className="hover:text-blue-600 transition-colors">Find a Doctor</Link>
          <Link href="/doctors" className="hover:text-blue-600 transition-colors">Directory</Link>
          <Link href="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
        </div>
        <div className="md:hidden">
            {/* Mobile menu could go here, omitting for simplicity in MVP */}
            <Link href="/search" className="text-sm font-medium text-blue-600">Find Doctor</Link>
        </div>
      </div>
    </nav>
  );
}
