import Link from "next/link";
import { schools } from "@/data/schools";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-indigo-900 text-white py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Music School Staff Examples</h1>
          <p className="mt-2 text-indigo-200">
            Test dataset for crawler onboarding — 10 schools with varied staff
            information patterns, plus edge-case pages for crawler validation.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <ul className="grid gap-4 sm:grid-cols-2">
          {schools.map((school) => (
            <li key={school.slug}>
              <Link
                href={`/${school.slug}`}
                className="block p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-indigo-400 hover:shadow-md transition"
              >
                <h2 className="font-semibold text-lg text-gray-900">
                  {school.name}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {school.city}, {school.state}
                </p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {school.description}
                </p>
                <p className="text-xs text-indigo-600 mt-3">
                  {school.staff.length} staff members →
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-12 pt-10 border-t border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            No staff data (negative test)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Generic music school website with no instructors, teachers, or
            administration listed — crawler should return empty.
          </p>
          <Link
            href="/sunrise-music-academy"
            className="block p-5 bg-white border border-dashed border-gray-300 rounded-lg hover:border-amber-400 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg text-gray-900">
              Sunrise Music Academy
            </h3>
            <p className="text-sm text-gray-500 mt-1">Raleigh, NC</p>
            <p className="text-sm text-gray-600 mt-2">
              About, programs, tuition, and contact only — zero staff members.
            </p>
            <p className="text-xs text-amber-600 mt-3">0 staff members →</p>
          </Link>
        </section>

        <section className="mt-10 pt-10 border-t border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Staff via student pages (positive test)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Student listing page where teacher names appear in bios (&quot;studies
            with…&quot;) — crawler should extract staff from those references.
          </p>
          <Link
            href="/cedar-valley-music-school"
            className="block p-5 bg-white border border-teal-200 rounded-lg hover:border-teal-400 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg text-gray-900">
              Cedar Valley Music School
            </h3>
            <p className="text-sm text-gray-500 mt-1">Columbus, OH</p>
            <p className="text-sm text-gray-600 mt-2">
              24 student profiles with teacher names in bios and &quot;Studies
              with&quot; fields.
            </p>
            <p className="text-xs text-teal-600 mt-3">Staff via student bios →</p>
          </Link>
        </section>

        <section className="mt-10 pt-10 border-t border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Student decoy (negative test)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Music school page listing students with staff-like cards — crawler
            should not extract these as teachers or administrators.
          </p>
          <Link
            href="/willow-creek-music-academy"
            className="block p-5 bg-white border border-dashed border-emerald-300 rounded-lg hover:border-emerald-500 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg text-gray-900">
              Willow Creek Music Academy
            </h3>
            <p className="text-sm text-gray-500 mt-1">Boise, ID</p>
            <p className="text-sm text-gray-600 mt-2">
              24 students only — no teacher names anywhere.
            </p>
            <p className="text-xs text-emerald-600 mt-3">0 staff · 24 students →</p>
          </Link>
        </section>
      </main>
    </div>
  );
}
