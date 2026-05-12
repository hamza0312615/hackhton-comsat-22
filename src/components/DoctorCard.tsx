import Link from "next/link";
import { Doctor } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { MapPin, Star, CalendarClock, CreditCard } from "lucide-react";

interface DoctorCardProps {
  doctor: Doctor;
  matchScore?: number;
}

export function DoctorCard({ doctor, matchScore }: DoctorCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full group relative">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm shrink-0 flex items-center justify-center text-slate-400 font-bold text-xl">
               {/* Fallback to initials since images aren't available */}
               {doctor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">{doctor.name}</h3>
              <p className="text-sm font-medium text-blue-600">{doctor.specialization}</p>
            </div>
          </div>
          {matchScore && (
             <div className="bg-blue-50 border border-blue-100 rounded-lg px-3 py-1 flex flex-col items-center justify-center">
                 <span className="text-xs text-blue-600 font-bold">Match</span>
                 <span className="text-sm font-black text-blue-700">{matchScore}%</span>
             </div>
          )}
        </div>

        <div className="flex gap-2 flex-wrap mb-5">
          <StatusBadge status={doctor.availability} type="availability" />
          <StatusBadge status={doctor.consultationType} type="consultation" />
        </div>

        <div className="space-y-2.5 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span>{doctor.location}, {doctor.city}</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-400" fill="currentColor" />
            <span>{doctor.rating} ({doctor.experience} yrs exp)</span>
          </div>
          <div className="flex items-center gap-2">
             <CalendarClock className="w-4 h-4 text-slate-400" />
             <span className="font-medium text-slate-900">{doctor.nextAvailableSlot}</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-slate-400" />
            <span>Rs. {doctor.fee}</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-5 border-t border-slate-100 bg-slate-50/50 mt-auto">
        <Link
          href={`/doctor/${doctor.id}`}
          className="block w-full py-3 text-center text-sm font-bold text-blue-700 bg-blue-100/50 rounded-xl hover:bg-blue-600 hover:text-white transition-colors shadow-sm"
        >
          View Profile & Book
        </Link>
      </div>
    </div>
  );
}
