import { AlertTriangle } from "lucide-react";

export function MedicalDisclaimer() {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-500 flex gap-3 mt-8">
      <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
      <p>
        <strong>Medical Disclaimer:</strong> This application uses AI to suggest potential specialists based on matching symptoms.
        It does <strong>not</strong> provide a medical diagnosis, medical advice, or treatment.
        Always consult a qualified healthcare provider for medical concerns. In case of emergency, call your local emergency services immediately.
      </p>
    </div>
  );
}
