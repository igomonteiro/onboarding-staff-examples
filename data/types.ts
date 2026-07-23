export type StaffRole = "teacher" | "admin";

export type CardVariant =
  | "avalon"
  | "cmi"
  | "minimal"
  | "contact-heading"
  | "split-name";

export interface StaffMember {
  id: string;
  /** Display name in the card heading — may be first name only, initials, email, etc. */
  heading: string;
  /** Full legal or preferred name, often only in bio */
  fullName?: string;
  roles: StaffRole[];
  instruments?: string[];
  title?: string;
  email?: string;
  phone?: string;
  bio: string;
  location?: string;
  /** Where contact info appears in the rendered HTML */
  emailInHeading?: boolean;
  emailInBio?: boolean;
  phoneInHeading?: boolean;
  phoneInBio?: boolean;
}

export interface MusicSchool {
  slug: string;
  name: string;
  city: string;
  state: string;
  description: string;
  cardVariant: CardVariant;
  staff: StaffMember[];
}
