"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Doctor } from "@/types";
import { getDoctors } from "@/lib/storage";
import { DoctorProfile } from "@/components/DoctorProfile";
import { AppointmentForm } from "@/components/AppointmentForm";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { ArrowLeft } from "lucide-react";

export default function DoctorProfilePage() {
  const params = useParams();
  const router = useRouter();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    const id = params.id as string;
    const allDoctors = getDoctors();
    const found = allDoctors.find(d => d.id === id);
    if (found) {
        setDoctor(found);
    }
  }, [params.id]);

  if (!doctor) {
      return (
          <div className="min-h-screen flex items-center justify-center bg-slate-50">
              <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4">

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            <div className="lg:col-span-2">
                <DoctorProfile doctor={doctor} />
            </div>
            <div className="lg:col-span-1">
                <div className="sticky top-24 pt-2">
                   <AppointmentForm doctor={doctor} />
                </div>
            </div>
        </div>

      </div>

      <ChatbotWidget doctor={doctor} />
    </div>
  );
}
