import type { StaffMember, CardVariant } from "@/data/types";
import { StaffCard } from "./StaffCard";

interface StaffGridProps {
  staff: StaffMember[];
  variant: CardVariant;
  sectionTitle: string;
  roleFilter: "teacher" | "admin";
}

export function StaffGrid({ staff, variant, sectionTitle, roleFilter }: StaffGridProps) {
  const filtered = staff.filter((m) => m.roles.includes(roleFilter));
  if (filtered.length === 0) return null;

  const roleLabel = roleFilter === "teacher" ? "Instructor" : "Administration";

  const gridClass =
    variant === "minimal"
      ? "divide-y divide-gray-200 border border-gray-200 rounded"
      : variant === "contact-heading"
        ? "flex flex-col gap-6"
        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">{sectionTitle}</h2>
      <div className={gridClass}>
        {filtered.map((member) => (
          <StaffCard
            key={`${member.id}-${roleFilter}`}
            member={member}
            variant={variant}
            roleLabel={roleLabel}
          />
        ))}
      </div>
    </section>
  );
}
