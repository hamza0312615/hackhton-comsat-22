import { Doctor, PatientLead } from '@/types';
import { savePatientLead } from './storage';

export interface ChatMessage {
    role: 'bot' | 'user';
    text: string;
}

export async function processChatbotFlow(
    doctor: Doctor,
    step: number,
    userData: Record<string, string>
): Promise<{ reply: string; nextStep: number; leadSaved?: boolean }> {

    if (doctor.availability === 'Available') {
        return {
            reply: `Hello! I'm the assistant for Dr. ${doctor.name}. The doctor is currently available! I recommend booking an appointment directly.`,
            nextStep: -1,
        };
    }

    // Chatbot flow for Busy/Offline doctors
    switch (step) {
        case 0:
            return {
                reply: `Hello! I'm the assistant for Dr. ${doctor.name}. The doctor is currently ${doctor.availability.toLowerCase()}. Please provide your name to start, and I'll make sure the doctor receives your request.`,
                nextStep: 1,
            };
        case 1:
             return {
                reply: `Nice to meet you, ${userData.name}. Could you please share your contact number?`,
                nextStep: 2,
            };
        case 2:
            return {
                reply: `Got it. Could you briefly describe your symptoms or reason for visit?`,
                nextStep: 3,
            };
        case 3:
             return {
                reply: `Thank you. What is your preferred time and consultation mode (Online or Physical)?`,
                nextStep: 4,
            };
        case 4:
            // Final step - save lead
            const newLead: PatientLead = {
                id: `lead-${Date.now()}`,
                doctorId: doctor.id,
                doctorName: doctor.name,
                patientName: userData.name,
                contactNumber: userData.phone,
                symptoms: userData.symptoms,
                preferredTime: userData.preference,
                consultationType: 'Online', // Simplified for demo
                status: 'Pending',
                createdAt: new Date().toISOString()
            };

            savePatientLead(newLead);

            return {
                reply: `Thank you! I have saved your details. A notification has been sent to Dr. ${doctor.name} successfully. The doctor's clinic will contact you soon.`,
                nextStep: 5,
                leadSaved: true
            };
        default:
             return {
                reply: "Your request has already been recorded. Thank you!",
                nextStep: 5
            }
    }
}
