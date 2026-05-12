export type ConsultationType = 'Online' | 'Physical' | 'Both';
export type AvailabilityStatus = 'Available' | 'Busy' | 'Offline';
export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
export type LeadStatus = 'Pending' | 'Contacted';

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  city: string;
  location: string;
  consultationType: ConsultationType;
  availability: AvailabilityStatus;
  rating: number;
  experience: number; // in years
  fee: number; // in PKR
  nextAvailableSlot: string;
  profileImage: string;
  bio: string;
  symptomsHandled: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  phone: string;
  age: number;
  symptoms: string;
  consultationType: ConsultationType | Omit<ConsultationType, 'Both'>;
  timeSlot: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface PatientLead {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  contactNumber: string;
  symptoms: string;
  preferredTime: string;
  consultationType: ConsultationType | Omit<ConsultationType, 'Both'>;
  status: LeadStatus;
  createdAt: string;
}

export interface RecommendationMatch {
  doctor: Doctor;
  matchScore: number;
  reason: string;
  bestMode: string;
}

export interface AIRecommendation {
  matches: RecommendationMatch[];
  urgencyLevel: 'Low' | 'Medium' | 'High' | 'Emergency';
  suggestedNextStep: string;
  safeMedicalDisclaimer: string;
}
