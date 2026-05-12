import { Appointment, PatientLead, Doctor } from '@/types';
import { mockDoctors } from '@/data/doctors';

// Safe wrapper for localStorage
const isBrowser = typeof window !== 'undefined';

// --- Appointments ---
export const getAppointments = (): Appointment[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('appointments');
    return data ? JSON.parse(data) : [];
};

export const saveAppointment = (appointment: Appointment): void => {
    if (!isBrowser) return;
    const current = getAppointments();
    localStorage.setItem('appointments', JSON.stringify([appointment, ...current]));
};

export const updateAppointmentStatus = (id: string, status: Appointment['status']): void => {
    if (!isBrowser) return;
    const current = getAppointments();
    const updated = current.map(app => app.id === id ? { ...app, status } : app);
    localStorage.setItem('appointments', JSON.stringify(updated));
}

// --- Patient Leads ---
export const getPatientLeads = (): PatientLead[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('patientLeads');
    return data ? JSON.parse(data) : [];
};

export const savePatientLead = (lead: PatientLead): void => {
    if (!isBrowser) return;
    const current = getPatientLeads();
    localStorage.setItem('patientLeads', JSON.stringify([lead, ...current]));
};

export const updateLeadStatus = (id: string, status: PatientLead['status']): void => {
    if (!isBrowser) return;
    const current = getPatientLeads();
    const updated = current.map(lead => lead.id === id ? { ...lead, status } : lead);
    localStorage.setItem('patientLeads', JSON.stringify(updated));
}

// --- Doctor Availability (Simulated Updates) ---
export const getDoctors = (): Doctor[] => {
    if (!isBrowser) return mockDoctors;
    const data = localStorage.getItem('doctors_override');
    if (data) {
        // Merge overrides with mockDoctors
        const overrides = JSON.parse(data) as Partial<Doctor>[];
        return mockDoctors.map(doc => {
            const override = overrides.find(o => o.id === doc.id);
            return override ? { ...doc, ...override } : doc;
        });
    }
    return mockDoctors;
};

export const updateDoctorAvailability = (id: string, availability: Doctor['availability']): void => {
     if (!isBrowser) return;
     let overrides: Partial<Doctor>[] = [];
     const data = localStorage.getItem('doctors_override');
     if (data) {
         overrides = JSON.parse(data);
     }

     const existingIndex = overrides.findIndex(o => o.id === id);
     if (existingIndex >= 0) {
         overrides[existingIndex].availability = availability;
     } else {
         overrides.push({ id, availability });
     }

     localStorage.setItem('doctors_override', JSON.stringify(overrides));
};