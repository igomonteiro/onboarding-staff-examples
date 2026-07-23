import type { StaffMember, CardVariant } from "@/data/types";

function ContactInHeading({ member }: { member: StaffMember }) {
  const parts: string[] = [];
  if (member.emailInHeading && member.email) parts.push(member.email);
  if (member.phoneInHeading && member.phone) parts.push(member.phone);
  if (parts.length === 0) return null;
  return (
    <p className="text-sm text-blue-700 mt-1">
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

function ContactInBio({ member }: { member: StaffMember }) {
  const items: React.ReactNode[] = [];
  if (member.emailInBio && member.email) {
    items.push(
      <span key="email">
        Email: <a href={`mailto:${member.email}`}>{member.email}</a>
      </span>
    );
  }
  if (member.phoneInBio && member.phone) {
    items.push(
      <span key="phone">
        Phone: <a href={`tel:${member.phone.replace(/\D/g, "")}`}>{member.phone}</a>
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

function StaffAvatar({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      className="w-full aspect-square bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center text-2xl font-bold text-indigo-700"
      aria-hidden
    >
      {initials || "?"}
    </div>
  );
}

interface StaffCardProps {
  member: StaffMember;
  variant: CardVariant;
  roleLabel: string;
}

export function StaffCard({ member, variant, roleLabel }: StaffCardProps) {
  const displayName = member.fullName ?? member.heading;
  const avatarName = member.fullName ?? member.heading;

  if (variant === "avalon") {
    return (
      <article className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
        <StaffAvatar name={avatarName} />
        {member.location && (
          <p className="px-4 pt-3 text-xs uppercase tracking-wide text-gray-500">
            {member.location} — {member.instruments?.join(", ")}
          </p>
        )}
        <div className="p-4">
          <p className="text-xs text-gray-400 uppercase">{roleLabel}</p>
          <h3 className="text-xl font-semibold mt-1">{member.heading}</h3>
          <ContactInHeading member={member} />
          <p className="text-gray-700 mt-3 text-sm leading-relaxed">{member.bio}</p>
          <ContactInBio member={member} />
        </div>
      </article>
    );
  }

  if (variant === "cmi") {
    return (
      <article className="bg-gray-50 border border-gray-200 p-5">
        <p className="text-xs text-gray-400 mb-1">{roleLabel}</p>
        <h4 className="text-sm font-medium text-gray-500">{member.heading}</h4>
        {member.instruments && (
          <p className="text-xs text-gray-500 mt-1">{member.instruments.join(", ")}</p>
        )}
        <h2 className="text-lg font-bold mt-2">{member.heading}</h2>
        <ContactInHeading member={member} />
        {member.instruments && (
          <p className="text-sm text-gray-600 mt-1">{member.instruments.join(", ")}</p>
        )}
        <p className="text-sm text-gray-700 mt-3">{member.bio}</p>
        <ContactInBio member={member} />
      </article>
    );
  }

  if (variant === "contact-heading") {
    return (
      <article className="border-l-4 border-amber-500 pl-4 py-3">
        <p className="text-xs text-amber-700 font-medium">{roleLabel}</p>
        <h3 className="text-lg font-bold text-gray-900">{member.heading}</h3>
        <ContactInHeading member={member} />
        {member.title && (
          <p className="text-sm text-gray-500 italic">{member.title}</p>
        )}
        {member.instruments && (
          <p className="text-sm text-gray-600 mt-1">{member.instruments.join(" · ")}</p>
        )}
        <p className="text-sm text-gray-700 mt-2">{member.bio}</p>
        <ContactInBio member={member} />
      </article>
    );
  }

  if (variant === "split-name") {
    return (
      <article className="bg-white border border-gray-300 rounded p-5">
        <div className="flex gap-4">
          <div className="w-16 h-16 shrink-0 rounded-full bg-teal-100 flex items-center justify-center text-teal-800 font-bold text-sm">
            {member.heading.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <p className="text-xs text-teal-600">{roleLabel}</p>
            <h3 className="font-semibold text-lg">{member.heading}</h3>
            {member.fullName && member.fullName !== member.heading && (
              <p className="text-xs text-gray-400">aka {member.fullName}</p>
            )}
            <ContactInHeading member={member} />
            {member.instruments && (
              <p className="text-sm text-gray-500">{member.instruments.join(", ")}</p>
            )}
            <p className="text-sm text-gray-700 mt-2">{member.bio}</p>
            <ContactInBio member={member} />
          </div>
        </div>
      </article>
    );
  }

  // minimal
  return (
    <article className="p-4 border-b border-gray-200">
      <p className="text-xs text-gray-400">{roleLabel}</p>
      <h3 className="font-medium text-base">{member.heading}</h3>
      <ContactInHeading member={member} />
      {member.title && <p className="text-sm text-gray-500">{member.title}</p>}
      {member.instruments && (
        <p className="text-sm text-gray-600">{member.instruments.join(", ")}</p>
      )}
      <p className="text-sm text-gray-700 mt-2">{member.bio}</p>
      <ContactInBio member={member} />
    </article>
  );
}
