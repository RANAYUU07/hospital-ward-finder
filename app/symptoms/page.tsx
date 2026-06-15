"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PatientSymptoms() {
  const symptoms = [
    "Fever",
    "Headache",
    "Chest Pain",
    "Nausea",
    "Stomach Pain",
    "Cough",
    "Dizziness",
    "Back Pain",
    "Acidity",
    "Vomiting",
    "Fatigue",
    "Shortness of Breath",
    "Diarrhea",
    "Constipation",
    "Sore Throat",
    "Runny Nose",
    "Muscle Pain",
    "Joint Pain",
    "Skin Rash",
    "Anxiety",
    "Depression",
    "Insomnia",
    "Weight Loss",
    "Weight Gain",
    "Blurred Vision",
    "Hearing Loss",
    "Memory Loss",
    "Frequent Urination",
    "Blood in Urine",
    "Swelling",
  ];

  const [selected, setSelected] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const router = useRouter();

  function toggleSymptoms(symptom: string) {
    if (selected.includes(symptom)) {
      setSelected(selected.filter((s) => s !== symptom));
    } else {
      setSelected([...selected, symptom]);
    }
  }

  async function handleSubmit() {
    const response = await fetch("/api/diagonsis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms: selected, description }),
    });

    const result = await response.json();
    localStorage.setItem("Ward Result", JSON.stringify(result));
    router.push("/result");
  }

  return (
    <main className="min-h-screen px-16 py-16 bg-slate-50 flex flex-col justify-center max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-2">
          Tell us how are you feeling...
        </h1>
        <p className="text-slate-500 text-base font-medium">
          Select all the symptoms you are having from the options below
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5 mb-8">
        {symptoms.map((symptom) => {
          const isSelected = selected.includes(symptom);
          return (
            <button
              key={symptom}
              type="button"
              onClick={() => toggleSymptoms(symptom)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 cursor-pointer border ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-100"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {symptom}
            </button>
          );
        })}
      </div>
      <div className="mb-6">
        <textarea
          name="Description"
          placeholder="Elaborate what you are feeling in detail here...."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full h-36 bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 resize-none text-sm leading-relaxed"
        ></textarea>
      </div>
      <div className="flex justify-center">
        <button
          type="button"
          className="bg-blue-600 text-white font-bold text-sm rounded-xl py-3.5 px-6 w-full shadow-sm shadow-blue-200 hover:bg-blue-700 transition-all duration-200 cursor-pointer tracking-wide"
          onClick={handleSubmit}
        >
          Submit Symptoms
        </button>
      </div>
    </main>
  );
}
