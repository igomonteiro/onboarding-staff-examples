import type { StudentProfile } from "@/data/student-types";

function ContactInHeading({ student }: { student: StudentProfile }) {
  const parts: string[] = [];
  if (student.emailInHeading && student.parentEmail) parts.push(student.parentEmail);
  if (student.phoneInHeading && student.parentPhone) parts.push(student.parentPhone);
  if (parts.length === 0) return null;
  return (
    <p className="text-sm text-teal-700 mt-1">
      {parts.map((p, i) => (
        <span key={p}>
          {i > 0 && " · "}
          {p.includes("@") ? (
            <a href={`mailto:${p}`}>{p}</a>
          ) : (
            <a href={`tel:${p.replace(/\D/g, "")}`}>{p}</a>
          )}
        </span>
      ))}
    </p>
  );
}

function ContactInBio({ student }: { student: StudentProfile }) {
  const items: React.ReactNode[] = [];
  if (student.emailInBio && student.parentEmail) {
    items.push(
      <span key="email">
        Email: <a href={`mailto:${student.parentEmail}`}>{student.parentEmail}</a>
      </span>
    );
  }
  if (student.phoneInBio && student.parentPhone) {
    items.push(
      <span key="phone">
        Phone: <a href={`tel:${student.parentPhone.replace(/\D/g, "")}`}>{student.parentPhone}</a>
      </span>
    );
  }
  if (items.length === 0) return null;
  return (
    <p className="text-sm text-gray-600 mt-2">
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && " · "}
          {item}
        </span>
      ))}
    </p>
  );
}

interface StudentCardProps {
  student: StudentProfile;
}

export function StudentCard({ student }: StudentCardProps) {
  const displayName = student.fullName ?? student.heading;

  return (
    <article className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
      <div className="w-full aspect-[4/3] bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center text-3xl font-bold text-teal-700">
        {displayName
          .split(/\s+/)
          .map((w) => w[0])
          .filter(Boolean)
          .slice(0, 2)
          .join("")
          .toUpperCase()}
      </div>
      <div className="p-4">
        {student.grade && (
          <p className="text-xs uppercase tracking-wide text-teal-600 font-medium">
            {student.grade}
            {student.age ? ` · Age ${student.age}` : ""}
          </p>
        )}
        <h3 className="text-xl font-semibold mt-1 text-gray-900">{student.heading}</h3>
        <ContactInHeading student={student} />
        <p className="text-sm text-gray-500 mt-1">
          {student.instruments.join(", ")}
          {student.yearsStudying
            ? ` · ${student.yearsStudying} year${student.yearsStudying > 1 ? "s" : ""} studying`
            : ""}
        </p>
        {student.teacher && (
          <p className="text-sm text-gray-500 mt-1">
            Studies with {student.teacher}
          </p>
        )}
        <p className="text-gray-700 mt-3 text-sm leading-relaxed">{student.bio}</p>
        <ContactInBio student={student} />
      </div>
    </article>
  );
}

interface StudentGridProps {
  students: StudentProfile[];
  sectionTitle: string;
}

export function StudentGrid({ students, sectionTitle }: StudentGridProps) {
  if (students.length === 0) return null;

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 border-b border-teal-200 pb-2 text-gray-900">
        {sectionTitle}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}
