"use client";
import { useState, useEffect } from "react"; // useeffect runs code after the page has loaded, useState is used to store data in the component.

type wardResult = {
  Ward: string;
  Floor: string;
  RoomNo: string;
  Urgency: string;
  specialises_in: string;
  what_they_do: string;
  note_for_patient: string;
};
export default function Result() {
  const [result, setResult] = useState<wardResult | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("Ward Result");
    if (data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResult(JSON.parse(data));
    }
  }, []);
  if (!result) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading your result...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 flex justify-center items-center">
      <div className="relative bg-white rounded-2xl shadow-xl p-8 max-w-md w-full border border-slate-100">
        <span
          className={`absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-sm ${
            result.Urgency === "Urgent"
              ? "bg-red-50 text-red-600 border border-red-200"
              : result.Urgency === "Moderate"
                ? "bg-amber-50 text-amber-600 border border-amber-200"
                : "bg-emerald-50 text-emerald-600 border border-emerald-200"
          }`}
        >
          {result.Urgency}
        </span>
        <div className="text-center mt-4 mb-8">
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            {result.Ward}
          </h1>
          <p className="text-slate-400 font-medium text-xs mt-1.5 uppercase tracking-wide">
            Floor {result.Floor} • Room {result.RoomNo}
          </p>
        </div>
        <div className="space-y-4">
          <div className="text-sm text-slate-600 leading-relaxed">
            <strong className="block text-m font-bold uppercase tracking-wider text-blue-600 mb-0.5">
              Specialisation
            </strong>
            {result.specialises_in}
          </div>

          <div className="text-sm text-slate-600 leading-relaxed">
            <strong className="block text-m font-bold uppercase tracking-wider text-blue-600 mb-0.5">
              Care Provided
            </strong>
            {result.what_they_do}
          </div>
          <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl text-sm text-slate-600 leading-relaxed mt-6">
            <strong className="block text-l font-bold uppercase tracking-wider text-blue-700 mb-1">
              Important Note for Patient
            </strong>
            {result.note_for_patient}
          </div>
        </div>
      </div>
    </main>
  );
}
