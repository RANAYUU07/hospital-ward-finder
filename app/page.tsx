import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main className="min-h-screen px-16 pb-12 pt-32 bg-slate-50">
        <section className="flex items-center gap-12 max-w-6xl mx-auto">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-9 py-3">
              <span className="text-8xl font-black text-slate-800 tracking-tight">
                Medi<span className="text-blue-600">Ward</span>
              </span>
              <span className="bg-blue-50 text-blue-700 text-[15px] font-bold px-2 py-5 rounded-md uppercase tracking-wider">
                v1.0
              </span>
            </div>

            <h1 className="text-5xl font-black text-slate-800 tracking-tight leading-tight">
              Find the right ward <br />
              <span className="text-blue-600">in seconds</span>
            </h1>
            <p className="text-slate-500 text-lg mt-4 max-w-md">
              Describe your symptoms and we will tell you exactly which ward to
              visit.
            </p>
            <div className="flex gap-4 mt-8">
              <Link
                href={"/symptoms"}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 shadow-sm shadow-blue-200 transition-all duration-200"
              >
                Find Your Ward
              </Link>
              <Link
                href={"/Wards"}
                className="border border-slate-200 bg-white text-slate-600 px-6 py-3 rounded-xl font-medium hover:bg-slate-50 hover:text-slate-800 transition-all duration-200"
              >
                View All Wards
              </Link>
            </div>
          </div>
          <div className="flex-1" id="sample_card">
            <div className="relative bg-white rounded-2xl shadow-xl p-8 max-w-md w-full border border-slate-100">
              <span className="absolute top-6 right-6 bg-amber-50 text-amber-600 border border-amber-200 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-sm">
                Urgency
              </span>
              <div className="text-center mt-4 mb-8">
                <span className="flex justify-center mb-3">
                  <Image
                    alt="logo"
                    src="/hospital-ward.png"
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </span>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                  Cardiology
                </h2>
                <p className="text-slate-400 font-medium text-l mt-1.5 tracking-wide">
                  3rd Floor Room 301
                </p>
              </div>
              <div className="space-y-4">
                <div className="text-sm text-slate-600 leading-relaxed">
                  <strong className="block text-m font-bold uppercase tracking-wider text-blue-600 mb-0.5">
                    Specialisation
                  </strong>
                  Heart and cardiovascular system conditions including chest
                  pain, irregular heartbeat, high blood pressure, and heart
                  failure.
                </div>

                <div className="text-sm text-slate-600 leading-relaxed">
                  <strong className="block text-m font-bold uppercase tracking-wider text-blue-600 mb-0.5">
                    Care provided
                  </strong>
                  Our cardiologists diagnose and treat all heart related
                  conditions using advanced ECG, echocardiography, and cardiac
                  monitoring equipment.
                </div>
                <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl text-sm text-slate-600 leading-relaxed mt-6">
                  <strong className="block text-l font-bold uppercase tracking-wider text-blue-700 mb-1">
                    Note for patient
                  </strong>
                  Please carry any previous ECG reports, blood pressure records,
                  and a list of current medications when visiting.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
