import Link from "next/link";
import type { Metadata } from "next";
import { StudentGrid } from "@/components/StudentCard";
import {
  willowCreekSchool,
  WILLOW_SECTION_TITLES,
} from "@/data/willow-creek-students";
import type { StudentProfile } from "@/data/student-types";

export const metadata: Metadata = {
  title: "Willow Creek Music Academy | Featured Musicians",
  description:
    "Meet the talented young musicians at Willow Creek Music Academy in Boise, ID.",
};

const SECTION_ORDER: StudentProfile["section"][] = [
  "spotlight",
  "recital",
  "ensemble",
  "honors",
];

export default function WillowCreekMusicAcademyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="text-emerald-600 hover:underline">
            ← Index
          </Link>
          <span>Home</span>
          <span>Programs</span>
          <span>Calendar</span>
          <span className="text-emerald-700 font-semibold">Musicians</span>
          <span>Contact</span>
        </div>
      </nav>

      <header className="bg-emerald-800 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-emerald-200 text-sm uppercase tracking-widest">
            {willowCreekSchool.city}, {willowCreekSchool.state}
          </p>
          <h1 className="text-4xl font-bold mt-2">{willowCreekSchool.name}</h1>
          <p className="mt-4 text-lg text-emerald-50 max-w-2xl">
            {willowCreekSchool.description}
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-gray-600 mb-10 max-w-3xl">
          Browse featured musicians from our recitals, chamber groups, and
          achievement awards. These profiles highlight the dedication and growth
          of our academy community.
        </p>

        {SECTION_ORDER.map((section) => (
          <StudentGrid
            key={section}
            sectionTitle={WILLOW_SECTION_TITLES[section]}
            students={willowCreekSchool.students.filter(
              (s) => s.section === section
            )}
          />
        ))}

        <section className="mt-8 p-6 bg-white border border-gray-200 rounded-lg">
          <h2 className="text-xl font-bold text-gray-900">About Our Academy</h2>
          <p className="mt-3 text-gray-700 text-sm leading-relaxed">
            Willow Creek Music Academy has served the Boise area since 2004. We
            offer private lessons, group classes, and seasonal recitals for
            students ages 5 through 18. Interested in enrolling? Contact us at{" "}
            <a
              href="mailto:hello@willowcreekmusic.org"
              className="text-emerald-700 hover:underline"
            >
              hello@willowcreekmusic.org
            </a>{" "}
            or{" "}
            <a href="tel:2085550400" className="text-emerald-700 hover:underline">
              (208) 555-0400
            </a>
            .
          </p>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-6 px-6 text-center text-sm text-gray-500">
        <p>
          {willowCreekSchool.name} — Crawler decoy test (students only, no
          teacher names) ·{" "}
          <Link href="/" className="text-emerald-600 hover:underline">
            Back to index
          </Link>
        </p>
      </footer>
    </div>
  );
}
