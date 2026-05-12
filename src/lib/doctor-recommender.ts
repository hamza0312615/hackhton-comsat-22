import { AIRecommendation } from '@/types';
import { mockDoctors } from '@/data/doctors';

const emergencyKeywords = ['chest pain', 'breathing difficulty', 'severe bleeding', 'unconsciousness', 'stroke', 'heart attack'];

const symptomMapping: Record<string, string> = {
  'acne': 'Dermatologist',
  'rash': 'Dermatologist',
  'skin': 'Dermatologist',
  'allergy': 'Dermatologist',
  'chest pain': 'Cardiologist',
  'heart': 'Cardiologist',
  'blood pressure': 'Cardiologist',
  'back pain': 'Orthopedic Specialist',
  'bone': 'Orthopedic Specialist',
  'joint': 'Orthopedic Specialist',
  'fracture': 'Orthopedic Specialist',
  'headache': 'Neurologist',
  'migraine': 'Neurologist',
  'seizure': 'Neurologist',
  'ear': 'ENT Specialist',
  'nose': 'ENT Specialist',
  'throat': 'ENT Specialist',
  'sinus': 'ENT Specialist',
  'fever': 'General Physician',
  'cough': 'General Physician',
  'flu': 'General Physician',
  'weakness': 'General Physician',
  'child': 'Pediatrician',
  'baby': 'Pediatrician',
  'infant': 'Pediatrician',
  'pregnancy': 'Gynecologist',
  'women health': 'Gynecologist',
  'anxiety': 'Psychiatrist',
  'depression': 'Psychiatrist',
  'stress': 'Psychiatrist',
  'tooth': 'Dentist',
  'dental': 'Dentist',
  'gum': 'Dentist'
};

export function getRecommendations(
  symptoms: string,
  city: string,
  consultationType: string,
  specialization?: string
): AIRecommendation {

  const symptomsLower = symptoms.toLowerCase();

  // 1. Check for emergency
  const isEmergency = emergencyKeywords.some(keyword => symptomsLower.includes(keyword));
  if (isEmergency) {
    return {
      matches: [],
      urgencyLevel: 'Emergency',
      suggestedNextStep: "Please contact emergency services immediately.",
      safeMedicalDisclaimer: "This is not a medical diagnosis. Please consult a qualified doctor."
    };
  }

  // 2. Identify likely specialization
  let targetSpecialization = specialization;

  if (!targetSpecialization) {
      // Find matching specialization from symptoms
      for (const [symptom, spec] of Object.entries(symptomMapping)) {
          if (symptomsLower.includes(symptom)) {
              targetSpecialization = spec;
              break;
          }
      }
  }

  // Fallback to General Physician if no match
  if (!targetSpecialization) {
      targetSpecialization = 'General Physician';
  }

  // 3. Score doctors
  const scoredDoctors = mockDoctors.map(doctor => {
    let score = 0;
    const reasons: string[] = [];

    // Specialization Match (High priority)
    if (doctor.specialization === targetSpecialization) {
      score += 50;
      reasons.push(`Specializes in treating your symptoms.`);
    }

    // Location Match
    if (city && doctor.city.toLowerCase() === city.toLowerCase()) {
      score += 20;
      reasons.push(`Located in your preferred city.`);
    }

    // Consultation Type Match
    if (consultationType !== 'Any') {
        if (doctor.consultationType === consultationType || doctor.consultationType === 'Both') {
             score += 15;
             reasons.push(`Offers your preferred consultation mode.`);
        }
    }

    // Availability
    if (doctor.availability === 'Available') {
      score += 10;
      reasons.push(`Currently available for instant booking.`);
    } else if (doctor.availability === 'Busy') {
        score += 5;
    }

    // Rating
    score += doctor.rating; // Add rating directly (0-5)

    return {
      doctor,
      matchScore: Math.min(100, Math.round(score)),
      reason: reasons.join(' '),
      bestMode: doctor.consultationType === 'Both' ? consultationType !== 'Any' ? consultationType : 'Online' : doctor.consultationType
    };
  });

  // Sort by score
  scoredDoctors.sort((a, b) => b.matchScore - a.matchScore);

  const matches = scoredDoctors.slice(0, 3);

  let suggestedNextStep = `Based on your symptoms, start with a ${targetSpecialization}.`;
  if (targetSpecialization === 'General Physician') {
      suggestedNextStep = "Based on your symptoms, start with a General Physician. If needed, they may refer you to a specialist.";
  }

  return {
    matches,
    urgencyLevel: 'Medium',
    suggestedNextStep,
    safeMedicalDisclaimer: "This is not a medical diagnosis. Please consult a qualified doctor."
  };
}
