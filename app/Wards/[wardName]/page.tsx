"use client";
import Link from "next/link";
import { use } from "react"; // Built-in React tool to safely unpack dynamic data hooks

type Props = {
  params: Promise<{ wardName: string }> | { wardName: string };
};

export default function DepartmentPage({ params }: Props) {
  // Unwraps the dynamic URL hook safely so it never drops an 'undefined' render state
  const resolvedParams = "then" in params ? use(params) : params;
  const formattedName = decodeURIComponent(resolvedParams.wardName);

  return (
    <main className="min-h-screen bg-slate-50 p-16 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 max-w-xl w-full">
        <h1 className="text-3xl font-black text-slate-800 capitalize mb-4">
          {formattedName} Department
        </h1>

        <p className="text-slate-500 mb-6">
          Welcome to the specialized clinic hub for{" "}
          <span className="capitalize font-medium text-slate-700">
            {formattedName}
          </span>{" "}
          management.
        </p>
        <Link
          href="/Wards"
          className="text-sm font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
        >
          ← Back to All Wards
        </Link>
      </div>
    </main>
  );
}
