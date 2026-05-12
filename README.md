# Smart Doctor Connect AI

## Overview
Smart Doctor Connect AI is an innovative healthcare platform designed to simplify and accelerate the process of finding and booking doctors in Pakistan.

## Problem Statement
In Pakistan, patients struggle to find available doctors nearby or online. There is no centralized platform with doctor profiles, specializations, real-time availability, appointment booking, and automated communication. This leads to long waiting times, delayed treatments, and general frustration for both patients and healthcare providers.

## Solution
Our platform offers a comprehensive solution by providing:
1. **AI Doctor Matching:** Patients enter their symptoms, and our intelligent rule-based AI engine recommends the best specialists based on symptoms, location, rating, and availability.
2. **Instant Appointments:** Patients can seamlessly book physical or online consultations.
3. **Automated Chatbot:** If a doctor is unavailable or busy, an AI chatbot steps in to collect the patient's details and reason for visit, ensuring no request is lost.
4. **Unified Dashboard:** Doctors and admins can manage appointments, patient leads, and real-time availability all in one place.

## AI Implementation
The AI recommendation engine works by scoring doctors across multiple dimensions:
- **Symptom Mapping:** Maps natural language symptoms (e.g., "headache", "chest pain") to specific medical specializations (e.g., "Neurologist", "Cardiologist").
- **Scoring System:** Assigns points based on specialization match, location proximity, preferred consultation mode, and the doctor's current availability status.
- **Match Confidence:** Generates a percentage score indicating how well a doctor fits the patient's needs.
- **Safety First:** The AI is strictly programmed not to diagnose. It provides an "AI Health Route" suggestion but always includes a medical disclaimer and detects emergency keywords to advise seeking immediate help.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** LocalStorage (Mock Database for MVP)
- **Icons:** Lucide React

## Demo Flow
1. **Landing Page:** Start at the homepage and read the value proposition.
2. **Search:** Enter symptoms like "back pain" and select a city. The AI will recommend Orthopedic Specialists and show a Match Confidence Score.
3. **Doctor Profile:** Click on a recommended doctor to view their profile, experience, and fee.
4. **Booking:** Use the appointment form to schedule a visit.
5. **Chatbot:** If the doctor is marked as "Busy" or "Offline", open the chatbot widget. Chat with the AI to leave your details, which will be simulated as an email notification to the doctor.
6. **Dashboard:** Navigate to `/dashboard` to see the newly created appointment and the patient lead collected by the chatbot. You can manage their statuses directly from here.

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment
This project is fully ready to be deployed on Vercel.
Simply push the code to a GitHub repository and import it into your Vercel dashboard. No environment variables are required for this MVP to function.

## Future Improvements
- Integrate a real backend database (e.g., PostgreSQL, MongoDB).
- Implement real-time WebSockets for the chatbot and notifications.
- Add patient and doctor authentication systems.
- Integrate a large language model (LLM) for more advanced symptom parsing and chatbot conversations.