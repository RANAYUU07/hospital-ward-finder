import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-slate-50 px-8 py-20 flex items-center justify-center">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-3">
              About Us
            </h1>
            <p className="text-slate-500 text-base leading-relaxed max-w-xl">
              Hospital Ward Finder helps patients find the right ward instantly
              using AI. We understand that visiting a hospital is already
              stressful — the last thing you need is to wander through confusing
              corridors not knowing where to go. Simply describe your symptoms,
              and our AI will guide you to exactly the right ward, complete with
              floor number, room details, and urgency level.
            </p>
          </div>

          <div>
            <h2 className="text-m font-bold uppercase tracking-wider text-blue-600 mb-2">
              How it works
            </h2>
            <p className="text-slate-500 text-base leading-relaxed max-w-xl">
              Enter your symptoms, our AI analyses them and recommends the exact
              ward you need to visit — complete with floor, room number and
              urgency level.
            </p>
          </div>
          <div className="border-l-4 border-blue-500 pl-4 py-5 bg-white rounded-r-xl pr-6 shadow-sm max-w-xl">
            <h2 className="text-xl font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              Project Provenance
            </h2>
            <p className="text-m text-slate-700 font-medium leading-relaxed">
              Designed and built by{" "}
              <span className="text-blue-600 font-semibold">Ayush</span> as a
              technical project assigned by an IIT professor. Powered by Next.js
              and Groq AI.
            </p>
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-full max-w-120 aspect-4/3">
            <Image
              src="/aboutPage1.svg"
              alt="Hospital system illustration"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
}
