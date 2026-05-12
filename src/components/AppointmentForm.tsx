"use client";

import { useState } from "react";
import { Doctor, Appointment } from "@/types";
import { saveAppointment } from "@/lib/storage";

interface AppointmentFormProps {
  doctor: Doctor;
}

export function AppointmentForm({ doctor }: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    symptoms: "",
    consultationType: doctor.consultationType === "Both" ? "Online" : doctor.consultationType,
    timeSlot: doctor.nextAvailableSlot,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [appointmentId, setAppointmentId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newAppointment: Appointment = {
      id: `apt-${Math.random().toString(36).substr(2, 9)}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      patientName: formData.name,
      phone: formData.phone,
      age: parseInt(formData.age),
      symptoms: formData.symptoms,
      consultationType: formData.consultationType as "Online" | "Physical",
      timeSlot: formData.timeSlot,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    saveAppointment(newAppointment);
    setAppointmentId(newAppointment.id);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Appointment Requested!</h3>
        <p className="text-slate-600 mb-6">Your request has been sent to Dr. {doctor.name}.</p>
        <div className="bg-white p-4 rounded-xl border border-slate-100 text-left mb-6">
           <p className="text-sm text-slate-500">Appointment ID</p>
           <p className="font-mono font-bold text-slate-800">{appointmentId}</p>
           <div className="mt-2 pt-2 border-t border-slate-100">
               <p className="text-sm text-slate-500">Scheduled Time</p>
               <p className="font-semibold text-slate-800">{formData.timeSlot}</p>
           </div>
        </div>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-emerald-600 font-semibold hover:text-emerald-700 underline text-sm"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-6 border-b pb-4">Book Appointment</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
          <input
            required
            type="text"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Phone</label>
            <input
              required
              type="tel"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Age</label>
            <input
              required
              type="number"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.age}
              onChange={e => setFormData({...formData, age: e.target.value})}
            />
          </div>
        </div>

        {doctor.consultationType === 'Both' && (
           <div>
             <label className="block text-sm font-semibold text-slate-700 mb-1">Consultation Type</label>
             <select
               className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
               value={formData.consultationType}
               onChange={e => setFormData({...formData, consultationType: e.target.value as "Online" | "Physical"})}
             >
                <option value="Online">Online Video</option>
                <option value="Physical">In-Person Clinic</option>
             </select>
           </div>
        )}

        <div>
           <label className="block text-sm font-semibold text-slate-700 mb-1">Selected Time Slot</label>
           <select
               className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
               value={formData.timeSlot}
               onChange={e => setFormData({...formData, timeSlot: e.target.value})}
             >
                <option value={doctor.nextAvailableSlot}>{doctor.nextAvailableSlot} (Next Available)</option>
                {/* Dummy alternative slots */}
                <option value="Tomorrow, 2:00 PM">Tomorrow, 2:00 PM</option>
                <option value="Tomorrow, 4:30 PM">Tomorrow, 4:30 PM</option>
             </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Briefly describe symptoms</label>
          <textarea
            required
            rows={2}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.symptoms}
            onChange={e => setFormData({...formData, symptoms: e.target.value})}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-md mt-4"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
