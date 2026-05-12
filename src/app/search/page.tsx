"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getRecommendations } from "@/lib/doctor-recommender";
import { AIRecommendation } from "@/types";
import { SearchForm } from "@/components/SearchForm";
import { DoctorCard } from "@/components/DoctorCard";
import { MatchScore } from "@/components/MatchScore";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const performSearch = (symptoms: string, city: string, consultationType: string, specialization: string) => {
    setIsSearching(true);

    // Simulate AI loading delay for effect
    setTimeout(() => {
        const result = getRecommendations(symptoms, city, consultationType, specialization);
        setRecommendation(result);
        setIsSearching(false);
    }, 1200);
  };

  useEffect(() => {
    const symptoms = searchParams.get("symptoms");
    const city = searchParams.get("city") || "Lahore";
    const consultationType = searchParams.get("consultationType") || "Any";
    const specialization = searchParams.get("specialization") || "";

    if (symptoms || specialization) {
      performSearch(symptoms || "", city, consultationType, specialization);
    }
  }, [searchParams]);

  const handleNewSearch = (symptoms: string, city: string, consultationType: string, specialization: string) => {
    const params = new URLSearchParams({
      symptoms,
      city,
      consultationType,
      specialization
    });
    router.replace(`/search?${params.toString()}`);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8 text-center">Find Your Doctor</h1>

      <div className="mb-12">
        <SearchForm onSearch={handleNewSearch} />
      </div>

      {isSearching && (
        <div className="py-20 flex flex-col items-center justify-center">
           <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
           <p className="text-blue-600 font-medium animate-pulse">AI is analyzing your symptoms...</p>
        </div>
      )}

      {!isSearching && recommendation && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

           <MatchScore recommendation={recommendation} />

           <div className="mt-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Recommended Doctors</h2>

              {recommendation.matches.length === 0 ? (
                 <div className="bg-white rounded-xl p-8 text-center border border-slate-200">
                    <p className="text-slate-600 text-lg">No doctors found matching your exact criteria right now. Try adjusting your search.</p>
                 </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendation.matches.map((match) => (
                    <DoctorCard
                      key={match.doctor.id}
                      doctor={match.doctor}
                      matchScore={match.matchScore}
                    />
                  ))}
                </div>
              )}
           </div>

           <MedicalDisclaimer />
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Suspense fallback={<div className="p-20 text-center">Loading search interface...</div>}>
         <SearchResults />
      </Suspense>
    </div>
  );
}
