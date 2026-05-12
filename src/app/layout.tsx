import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Smart Doctor Connect AI",
  description: "Find the right doctor in Pakistan instantly using AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-slate-50 text-slate-900 flex flex-col`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
           <div className="container mx-auto px-4">
              &copy; {new Date().getFullYear()} Smart Doctor Connect AI. Built for the Hackathon.
           </div>
        </footer>
      </body>
    </html>
  );
}
