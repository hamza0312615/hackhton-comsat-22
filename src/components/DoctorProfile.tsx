import { Doctor } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { MapPin, Star, CalendarClock, CreditCard, Stethoscope, Briefcase } from "lucide-react";

interface DoctorProfileProps {
  doctor: Doctor;
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-slate-200 overflow-hidden border-4 border-white shadow-md shrink-0 flex items-center justify-center text-slate-400 font-bold text-3xl">
            {doctor.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="flex-grow">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
             <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">{doctor.name}</h1>
                <p className="text-lg font-medium text-blue-600 mb-2">{doctor.specialization}</p>
                <div className="flex gap-2 flex-wrap">
                  <StatusBadge status={doctor.availability} type="availability" />
                  <StatusBadge status={doctor.consultationType} type="consultation" />
                </div>
             </div>
             <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-center gap-2">
                 <Star className="w-6 h-6 text-amber-400" fill="currentColor" />
                 <div>
                     <p className="text-sm text-amber-900 font-bold leading-none">{doctor.rating} Rating</p>
                     <p className="text-xs text-amber-700">Highly Recommended</p>
                 </div>
             </div>
          </div>

          <p className="text-slate-600 mb-6 leading-relaxed max-w-3xl">
            {doctor.bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
             <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
               <Briefcase className="w-5 h-5 text-blue-500" />
               <div>
                   <p className="text-slate-500 text-xs font-semibold">Experience</p>
                   <p className="font-bold text-slate-900">{doctor.experience} Years</p>
               </div>
             </div>
             <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
               <CreditCard className="w-5 h-5 text-blue-500" />
               <div>
                   <p className="text-slate-500 text-xs font-semibold">Consultation Fee</p>
                   <p className="font-bold text-slate-900">Rs. {doctor.fee}</p>
               </div>
             </div>
             <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
               <MapPin className="w-5 h-5 text-blue-500" />
               <div>
                   <p className="text-slate-500 text-xs font-semibold">Clinic Location</p>
                   <p className="font-bold text-slate-900">{doctor.location}, {doctor.city}</p>
               </div>
             </div>
             <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
               <CalendarClock className="w-5 h-5 text-blue-500" />
               <div>
                   <p className="text-slate-500 text-xs font-semibold">Next Available</p>
                   <p className="font-bold text-slate-900">{doctor.nextAvailableSlot}</p>
               </div>
             </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
             <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
               <Stethoscope className="w-4 h-4 text-slate-400" />
               Commonly Treats
             </h4>
             <div className="flex flex-wrap gap-2">
                {doctor.symptomsHandled.map(symp => (
                   <span key={symp} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium capitalize">
                      {symp}
                   </span>
                ))}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
