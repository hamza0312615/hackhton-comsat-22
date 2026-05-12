import { AIRecommendation } from "@/types";
import { AlertCircle, BrainCircuit } from "lucide-react";

interface MatchScoreProps {
  recommendation: AIRecommendation;
}

export function MatchScore({ recommendation }: MatchScoreProps) {
  const isEmergency = recommendation.urgencyLevel === 'Emergency';

  if (isEmergency) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl my-6">
        <div className="flex items-center gap-3 text-red-700 font-bold text-lg mb-2">
          <AlertCircle className="w-6 h-6" />
          EMERGENCY ALERT
        </div>
        <p className="text-red-600 font-medium">{recommendation.suggestedNextStep}</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-6 md:p-8 rounded-2xl my-8 shadow-sm">
      <div className="flex items-center gap-3 text-blue-800 font-bold text-xl mb-4">
        <BrainCircuit className="w-6 h-6 text-blue-600" />
        AI Health Route
      </div>

      <p className="text-slate-700 text-lg mb-6 leading-relaxed">
        {recommendation.suggestedNextStep}
      </p>

      {recommendation.matches.length > 0 && (
         <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
               Top Match Insight
            </h4>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div>
                  <p className="text-slate-600 mb-1"><span className="font-semibold text-slate-900">Dr. {recommendation.matches[0].doctor.name}</span></p>
                  <p className="text-sm text-slate-500">{recommendation.matches[0].reason}</p>
               </div>
               <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-blue-600">{recommendation.matches[0].matchScore}%</div>
                  <div className="text-xs font-medium text-slate-400 uppercase">Match Confidence</div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
