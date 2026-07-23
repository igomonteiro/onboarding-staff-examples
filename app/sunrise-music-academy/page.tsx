import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sunrise Music Academy | Music Lessons for All Ages",
  description:
    "Sunrise Music Academy offers private lessons, group classes, and summer camps in Raleigh, NC.",
};

const programs = [
  {
    title: "Private Lessons",
    description:
      "One-on-one instruction in piano, guitar, voice, drums, violin, and more. Lessons are 30, 45, or 60 minutes.",
  },
  {
    title: "Group Classes",
    description:
      "Early childhood music, beginner ukulele clubs, and teen rock band workshops run throughout the year.",
  },
  {
    title: "Summer Camps",
    description:
      "Week-long camps for ages 6–14 covering songwriting, ensemble playing, and music exploration.",
  },
  {
    title: "Recitals & Events",
    description:
      "Students perform twice a year in our community recital series at the downtown arts center.",
  },
];

export default function SunriseMusicAcademyPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <nav className="border-b border-gray-200 bg-amber-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap gap-6 text-sm font-medium text-amber-900">
          <Link href="/" className="text-amber-600 hover:underline">
            ← Index
          </Link>
          <span>Home</span>
          <span>Programs</span>
          <span>Tuition</span>
          <span>Calendar</span>
          <span>Contact</span>
        </div>
      </nav>

      <header className="bg-amber-600 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-100 text-sm uppercase tracking-widest">
            Raleigh, North Carolina
          </p>
          <h1 className="text-4xl font-bold mt-2">Sunrise Music Academy</h1>
          <p className="mt-4 text-lg text-amber-50 max-w-2xl">
            Inspiring musicians of every age since 2001. Quality instruction in
            a welcoming, family-friendly environment.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">
        <section>
          <h2 className="text-2xl font-bold text-gray-900">About Us</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Sunrise Music Academy was founded with a simple belief: everyone can
            learn to make music. Our studio on Hillsborough Street has grown from
            a single practice room to a full-service academy serving hundreds of
            families across the Triangle area.
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            We focus on building strong fundamentals while keeping lessons
            engaging and fun. Whether your child is picking up an instrument for
            the first time or you are returning to music after years away, we
            have a program that fits.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900">Our Programs</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {programs.map((program) => (
              <div
                key={program.title}
                className="border border-gray-200 rounded-lg p-5 bg-gray-50"
              >
                <h3 className="font-semibold text-lg">{program.title}</h3>
                <p className="mt-2 text-sm text-gray-600">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900">Tuition & Policies</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Monthly tuition is billed on the first of each month. A one-time
            registration fee applies to new students. We offer a 10% sibling
            discount and flexible make-up policies for scheduled absences.
          </p>
          <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
            <li>30-minute lesson: $140/month</li>
            <li>45-minute lesson: $195/month</li>
            <li>60-minute lesson: $250/month</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900">Why Choose Sunrise?</h2>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li>✓ Convenient location with free parking</li>
            <li>✓ Comfortable waiting area for parents</li>
            <li>✓ Instrument rental partnerships available</li>
            <li>✓ Year-round enrollment — start any time</li>
          </ul>
        </section>

        <section className="bg-amber-50 border border-amber-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
          <p className="mt-4 text-gray-700">
            Ready to get started? We would love to hear from you.
          </p>
          <dl className="mt-6 space-y-3 text-gray-700">
            <div>
              <dt className="font-medium text-gray-900">Address</dt>
              <dd>1842 Hillsborough St, Raleigh, NC 27607</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Phone</dt>
              <dd>
                <a href="tel:9195550180" className="text-amber-700 hover:underline">
                  (919) 555-0180
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Email</dt>
              <dd>
                <a
                  href="mailto:hello@sunrisemusicacademy.com"
                  className="text-amber-700 hover:underline"
                >
                  hello@sunrisemusicacademy.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Hours</dt>
              <dd>Monday–Friday 2pm–8pm, Saturday 9am–3pm</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-8 px-6 text-center text-sm text-gray-500">
        <p>© 2026 Sunrise Music Academy. All rights reserved.</p>
        <p className="mt-2">
          <Link href="/" className="text-amber-700 hover:underline">
            Back to crawler test index
          </Link>
        </p>
      </footer>
    </div>
  );
}
