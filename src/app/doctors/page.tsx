"use client";

import { useState, useEffect } from "react";
import { Doctor } from "@/types";
import { getDoctors } from "@/lib/storage";
import { DoctorCard } from "@/components/DoctorCard";

export default function DoctorsDirectoryPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);

  const [filterCity, setFilterCity] = useState("All");
  const [filterSpec, setFilterSpec] = useState("All");

  useEffect(() => {
    const data = getDoctors();
    setDoctors(data);
    setFilteredDoctors(data);
  }, []);

  useEffect(() => {
     let result = doctors;
     if (filterCity !== "All") {
         result = result.filter(d => d.city === filterCity);
     }
     if (filterSpec !== "All") {
         result = result.filter(d => d.specialization === filterSpec);
     }
     setFilteredDoctors(result);
  }, [filterCity, filterSpec, doctors]);

  const cities = ["All", ...Array.from(new Set(doctors.map(d => d.city)))];
  const specializations = ["All", ...Array.from(new Set(doctors.map(d => d.specialization)))];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Doctor Directory</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">Browse our complete list of verified healthcare professionals.</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-4 w-full sm:w-auto">
             <div className="flex-1 sm:flex-none">
                 <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">City</label>
                 <select
                   value={filterCity}
                   onChange={e => setFilterCity(e.target.value)}
                   className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                 >
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                 </select>
             </div>
             <div className="flex-1 sm:flex-none">
                 <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">Specialization</label>
                 <select
                   value={filterSpec}
                   onChange={e => setFilterSpec(e.target.value)}
                   className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                 >
                    {specializations.map(s => <option key={s} value={s}>{s}</option>)}
                 </select>
             </div>
          </div>
          <div className="text-sm text-slate-500 font-medium">
              Showing {filteredDoctors.length} doctors
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDoctors.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>

      {filteredDoctors.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
             <p className="text-slate-500 text-lg">No doctors found matching your filters.</p>
             <button
               onClick={() => {setFilterCity("All"); setFilterSpec("All");}}
               className="mt-4 text-blue-600 font-medium hover:underline"
             >
               Clear Filters
             </button>
          </div>
      )}
    </div>
  );
}
