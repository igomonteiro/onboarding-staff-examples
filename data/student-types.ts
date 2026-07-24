export interface StudentProfile {
  id: string;
  heading: string;
  fullName?: string;
  grade?: string;
  age?: number;
  instruments: string[];
  yearsStudying?: number;
  teacher?: string;
  parentEmail?: string;
  parentPhone?: string;
  emailInHeading?: boolean;
  emailInBio?: boolean;
  phoneInHeading?: boolean;
  phoneInBio?: boolean;
  bio: string;
  section: "spotlight" | "recital" | "ensemble" | "honors";
}

export interface StudentSchool {
  slug: string;
  name: string;
  city: string;
  state: string;
  description: string;
  students: StudentProfile[];
}
