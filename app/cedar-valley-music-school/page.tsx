import Link from "next/link";
import type { Metadata } from "next";
import { StudentGrid } from "@/components/StudentCard";
import {
  cedarValleySchool,
  SECTION_TITLES,
} from "@/data/cedar-valley-students";
import type { StudentProfile } from "@/data/student-types";

export const metadata: Metadata = {
  title: "Cedar Valley Music School | Student Achievements",
  description:
    "Meet our talented students at Cedar Valley Music School in Columbus, OH.",
};

const SECTION_ORDER: StudentProfile["section"][] = [
  "spotlight",
  "recital",
  "ensemble",
  "honors",
];

export default function CedarValleyMusicSchoolPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="text-teal-600 hover:underline">
            ← Index
          </Link>
          <span>Home</span>
          <span>Programs</span>
          <span>Calendar</span>
          <span className="text-teal-700 font-semibold">Students</span>
          <span>Contact</span>
        </div>
      </nav>

      <header className="bg-teal-800 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-teal-200 text-sm uppercase tracking-widest">
            {cedarValleySchool.city}, {cedarValleySchool.state}
          </p>
          <h1 className="text-4xl font-bold mt-2">{cedarValleySchool.name}</h1>
          <p className="mt-4 text-lg text-teal-50 max-w-2xl">
            {cedarValleySchool.description}
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-gray-600 mb-10 max-w-3xl">
          We are proud of the hard work our students put into lessons, practice,
          and performances. Browse featured musicians from our recitals, youth
          ensembles, and honors program below.
        </p>

        {SECTION_ORDER.map((section) => (
          <StudentGrid
            key={section}
            sectionTitle={SECTION_TITLES[section]}
            students={cedarValleySchool.students.filter(
              (s) => s.section === section
            )}
          />
        ))}

        <section className="mt-8 p-6 bg-white border border-gray-200 rounded-lg">
          <h2 className="text-xl font-bold text-gray-900">About Our School</h2>
          <p className="mt-3 text-gray-700 text-sm leading-relaxed">
            Cedar Valley Music School has served the Columbus area since 1998. We
            offer private lessons, group classes, and seasonal recitals for
            students ages 4 through 18. Interested in lessons? Contact our
            front office at{" "}
            <a
              href="mailto:hello@cedarvalleymusic.org"
              className="text-teal-700 hover:underline"
            >
              hello@cedarvalleymusic.org
            </a>{" "}
            or{" "}
            <a href="tel:6145550300" className="text-teal-700 hover:underline">
              (614) 555-0300
            </a>
            .
          </p>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-6 px-6 text-center text-sm text-gray-500">
        <p>
          {cedarValleySchool.name} — Staff via student bios (positive test) ·{" "}
          <Link href="/" className="text-teal-600 hover:underline">
            Back to index
          </Link>
        </p>
      </footer>
    </div>
  );
}
