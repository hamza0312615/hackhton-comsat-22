"use client";

import { useEffect, useState } from "react";
import { getAppointments, getPatientLeads, getDoctors, updateAppointmentStatus, updateLeadStatus, updateDoctorAvailability } from "@/lib/storage";
import { Appointment, PatientLead, Doctor } from "@/types";
import { DashboardStats } from "@/components/DashboardStats";
import { StatusBadge } from "@/components/StatusBadge";
import { Users, CalendarDays, MessageSquareText, ActivitySquare } from "lucide-react";

export default function DashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [leads, setLeads] = useState<PatientLead[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  const loadData = () => {
    setAppointments(getAppointments());
    setLeads(getPatientLeads());
    setDoctors(getDoctors());
  };

  useEffect(() => {
    loadData();
    // Simulate real-time updates for hackathon demo
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleApptStatus = (id: string, status: Appointment['status']) => {
      updateAppointmentStatus(id, status);
      loadData();
  };

  const handleLeadStatus = (id: string, status: PatientLead['status']) => {
      updateLeadStatus(id, status);
      loadData();
  };

  const handleDocAvailability = (id: string, status: Doctor['availability']) => {
      updateDoctorAvailability(id, status);
      loadData();
  }

  // Stats calcs
  const onlineCount = appointments.filter(a => a.consultationType === 'Online').length;
  const physicalCount = appointments.filter(a => a.consultationType === 'Physical').length;
  const pendingLeads = leads.filter(l => l.status === 'Pending').length;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Admin / Doctor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
         <DashboardStats
            title="Total Doctors"
            value={doctors.length}
            icon={<Users className="w-6 h-6" />}
         />
         <DashboardStats
            title="Total Appointments"
            value={appointments.length}
            icon={<CalendarDays className="w-6 h-6" />}
            trend={`${onlineCount} Online / ${physicalCount} Physical`}
            trendUp={true}
         />
         <DashboardStats
            title="Pending Requests (Chatbot)"
            value={pendingLeads}
            icon={<MessageSquareText className="w-6 h-6" />}
            trend="Needs attention"
            trendUp={false}
         />
         <DashboardStats
            title="Most Searched Spec"
            value="Cardiologist" // Hardcoded for demo
            icon={<ActivitySquare className="w-6 h-6" />}
         />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Appointments Table */}
         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 overflow-hidden flex flex-col h-[500px]">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Appointments</h2>
            <div className="overflow-y-auto flex-grow pr-2">
               {appointments.length === 0 ? (
                   <p className="text-slate-500 text-sm py-4">No appointments found.</p>
               ) : (
                   <div className="space-y-4">
                       {appointments.map(apt => (
                           <div key={apt.id} className="p-5 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 transition-colors shadow-sm text-sm flex flex-col gap-3">
                               <div className="flex justify-between items-start">
                                   <div>
                                       <p className="font-bold text-slate-900 text-base">{apt.patientName}</p>
                                       <p className="text-slate-500 font-medium">with {apt.doctorName}</p>
                                   </div>
                                   <StatusBadge status={apt.status} type="appointment" />
                               </div>
                               <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex justify-between items-center text-xs text-slate-600 font-medium">
                                  <span>{apt.timeSlot}</span>
                                  <span>{apt.consultationType}</span>
                               </div>
                               <div className="flex justify-between items-center mt-1">
                                   <p className="text-xs text-slate-500 truncate max-w-[200px] italic">&quot;{apt.symptoms}&quot;</p>
                                   {apt.status === 'Pending' && (
                                       <div className="flex gap-2">
                                           <button onClick={() => handleApptStatus(apt.id, 'Confirmed')} className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-200 transition-colors">Confirm</button>
                                           <button onClick={() => handleApptStatus(apt.id, 'Cancelled')} className="text-xs font-bold bg-red-100 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-200 transition-colors">Cancel</button>
                                       </div>
                                   )}
                               </div>
                           </div>
                       ))}
                   </div>
               )}
            </div>
         </div>

         {/* Patient Leads from Chatbot */}
         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 overflow-hidden flex flex-col h-[500px]">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Patient Leads (AI Chatbot)</h2>
            <div className="overflow-y-auto flex-grow pr-2">
               {leads.length === 0 ? (
                   <p className="text-slate-500 text-sm py-4">No chatbot leads yet.</p>
               ) : (
                   <div className="space-y-4">
                       {leads.map(lead => (
                           <div key={lead.id} className="p-4 rounded-xl border border-amber-100 bg-amber-50 text-sm flex flex-col gap-2 relative">
                               {lead.status === 'Pending' && <div className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full animate-ping"></div>}
                               <div className="flex justify-between items-start pr-4">
                                   <div>
                                       <p className="font-bold text-slate-900">{lead.patientName} <span className="text-slate-500 font-normal">for</span> {lead.doctorName}</p>
                                       <p className="text-slate-600 font-medium">{lead.contactNumber}</p>
                                   </div>
                                   <span className={`px-2 py-1 rounded text-xs font-bold ${lead.status === 'Pending' ? 'bg-amber-200 text-amber-800' : 'bg-slate-200 text-slate-700'}`}>
                                       {lead.status}
                                   </span>
                               </div>
                               <p className="text-xs text-slate-700 mt-1">Prefers: {lead.preferredTime}</p>
                               <div className="flex justify-between items-center mt-2 pt-2 border-t border-amber-200/50">
                                   <p className="text-xs text-slate-600 truncate max-w-[200px]">&quot;{lead.symptoms}&quot;</p>
                                   {lead.status === 'Pending' && (
                                       <button onClick={() => handleLeadStatus(lead.id, 'Contacted')} className="text-xs bg-slate-900 text-white px-2 py-1 rounded hover:bg-slate-800">Mark Contacted</button>
                                   )}
                               </div>
                           </div>
                       ))}
                   </div>
               )}
            </div>
         </div>

         {/* Doctor Availability Manager */}
         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 lg:col-span-2">
             <h2 className="text-xl font-bold text-slate-900 mb-4">Manage Doctor Availability</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {doctors.map(doc => (
                     <div key={doc.id} className="flex items-center justify-between p-3 border rounded-xl bg-slate-50">
                         <div>
                             <p className="font-bold text-sm text-slate-900">{doc.name}</p>
                             <p className="text-xs text-slate-500">{doc.specialization}</p>
                         </div>
                         <select
                             value={doc.availability}
                             onChange={(e) => handleDocAvailability(doc.id, e.target.value as Doctor['availability'])}
                             className={`text-xs font-bold rounded px-2 py-1 border-0 focus:ring-2 ${
                                 doc.availability === 'Available' ? 'bg-emerald-100 text-emerald-700' :
                                 doc.availability === 'Busy' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-700'
                             }`}
                         >
                             <option value="Available">Available</option>
                             <option value="Busy">Busy</option>
                             <option value="Offline">Offline</option>
                         </select>
                     </div>
                 ))}
             </div>
         </div>

      </div>
    </div>
  );
}
