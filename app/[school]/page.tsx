import Link from "next/link";
import { notFound } from "next/navigation";
import { StaffGrid } from "@/components/StaffGrid";
import { getSchoolBySlug, schools } from "@/data/schools";

interface PageProps {
  params: Promise<{ school: string }>;
}

export function generateStaticParams() {
  return schools.map((s) => ({ school: s.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { school: slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) return { title: "Not Found" };
  return {
    title: `${school.name} | Staff`,
    description: school.description,
  };
}

export default async function SchoolPage({ params }: PageProps) {
  const { school: slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="text-sm text-indigo-600 hover:underline mb-4 inline-block"
          >
            ← All schools
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">{school.name}</h1>
          <p className="text-gray-500 mt-1">
            {school.city}, {school.state}
          </p>
          <p className="text-gray-700 mt-4 max-w-2xl">{school.description}</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <StaffGrid
          staff={school.staff}
          variant={school.cardVariant}
          sectionTitle="Our Instructors"
          roleFilter="teacher"
        />
        <StaffGrid
          staff={school.staff}
          variant={school.cardVariant}
          sectionTitle="Administration & Staff"
          roleFilter="admin"
        />
      </main>

      <footer className="border-t border-gray-200 py-6 px-6 text-center text-sm text-gray-500">
        <p>
          {school.name} — Crawler test data ·{" "}
          <Link href="/" className="text-indigo-600 hover:underline">
            Back to index
          </Link>
        </p>
      </footer>
    </div>
  );
}
