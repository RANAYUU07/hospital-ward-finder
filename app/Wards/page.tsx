import Link from "next/link";

export default function WardsList() {
  const wards = [
    {
      name: "Cardiology",
      emoji: "🫀",
      description: "Specializes in heart-related conditions and diseases.",
    },
    {
      name: "Neurology",
      emoji: "🧠",
      description: "Specializes in nervous system disorders.",
    },
    {
      name: "Orthopedics",
      emoji: "🦴",
      description: "Specializes in musculoskeletal system disorders.",
    },
    {
      name: "Pediatrics",
      emoji: "👶",
      description: "Specializes in child health and diseases.",
    },
    {
      name: "Oncology",
      emoji: "🎗️",
      description: "Specializes in cancer treatment.",
    },
    {
      name: "Gastroenterology",
      emoji: "🩺", // Swapped out 🤢 for a professional medical icon
      description: "Specializes in digestive system disorders.",
    },
    {
      name: "Pulmonology",
      emoji: "🫁",
      description: "Specializes in respiratory system disorders.",
    },
    {
      name: "Nephrology",
      emoji: "🧪", // Swapped out 🦴 for a clear specialty differentiator
      description: "Specializes in kidney-related conditions.",
    },
    {
      name: "Endocrinology",
      emoji: "🧬", // Swapped out 🩸 for a hormone/DNA variant
      description: "Specializes in hormonal disorders.",
    },
    {
      name: "Rheumatology",
      emoji: "💪", // Swapped out 🦴 for joints/muscles context
      description: "Specializes in autoimmune and inflammatory diseases.",
    },
    {
      name: "Dermatology",
      emoji: "🧴",
      description: "Specializes in skin conditions.",
    },
    {
      name: "Psychiatry",
      emoji: "💭", // Swapped 🧠 for a thought cloud to differentiate from Neurology
      description: "Specializes in mental health disorders.",
    },
    {
      name: "Ophthalmology",
      emoji: "👁️",
      description: "Specializes in eye conditions.",
    },
    {
      name: "ENT (Ear, Nose, Throat)",
      emoji: "👂",
      description: "Specializes in ear, nose, and throat conditions.",
    },
    {
      name: "Urology",
      emoji: "💧",
      description: "Specializes in urinary system disorders.",
    },
    {
      name: "Gynecology",
      emoji: "🤰",
      description: "Specializes in women's reproductive health.",
    },
    {
      name: "Hematology",
      emoji: "🩸",
      description: "Specializes in blood-related conditions.",
    },
    {
      name: "Infectious Diseases",
      emoji: "🦠",
      description: "Specializes in diseases caused by pathogens.",
    },
    {
      name: "Geriatrics",
      emoji: "🧓",
      description: "Specializes in elderly care and age-related conditions.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-16 py-16">
      <div className="max-w-6xl mx-auto mb-12">
        <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-2">
          Our Wards
        </h1>
        <p className="text-slate-500 text-base font-medium">
          All available medical departments at a glance
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {wards.map((ward) => (
          <div
            key={ward.name}
            className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-4 text-2xl select-none">
                {ward.emoji}
              </div>
              <h2 className="text-lg font-bold text-slate-800 tracking-tight mb-1.5">
                {ward.name}
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                {ward.description}
              </p>
              <Link
                href={`/Wards/${ward.name.toLowerCase()}`}
                className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center text-xs font-bold text-blue-600 uppercase tracking-wider select-none hover:text-blue-700 transition-colors"
              >
                <span>Department Details</span>
                <span className="text-sm">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
