import type { StaffMember } from "./types";

const FIRST_NAMES = [
  "Ana", "Carlos", "Sofia", "Marco", "Elena", "Jorge", "Rosa", "Fernando",
  "Gabriela", "Ricardo", "Lucia", "Pedro", "Alejandro", "Marina", "Javier",
  "Camila", "Daniel", "Adriana", "Roberto", "Natalia", "Andres", "Claudia",
  "Oscar", "Teresa", "Manuel", "Veronica", "Hector", "Gloria", "Eduardo",
  "Isabel", "Pablo", "Cristina", "Raul", "Monica", "Sergio", "Beatriz",
  "Arturo", "Diana", "Francisco", "Laura", "Antonio", "Victor", "Alicia",
  "Enrique", "Mariana", "Gabriel", "Julia", "Ignacio", "Paula", "Ramon",
  "Silvia", "Alvaro", "Esther", "Emilio", "Raquel", "Felipe", "Ines",
  "Gonzalo", "Pilar", "Mauricio", "Dolores", "Nestor", "Tomas", "Luz",
  "Cesar", "Rocio", "Ivan", "Consuelo", "Ruben", "Mercedes", "Joaquin",
  "Amparo", "Leonardo", "Remedios", "Nicolas", "Omar", "Yolanda", "Bruno",
  "Esperanza", "Mateo", "Milagros", "Graciela", "Rodrigo", "Catalina",
  "Hugo", "Jimena", "Santiago", "Valeria", "Emilia", "Matias", "Renata",
  "Sebastian", "Luciana", "Maximo", "Bianca", "Thiago", "Aurora", "Felix",
];

const LAST_NAMES = [
  "Morales", "Dominguez", "Ruiz", "Ortega", "Costa", "Alvarez", "Gomez",
  "Fernandez", "Garcia", "Rodriguez", "Martinez", "Lopez", "Hernandez",
  "Gonzalez", "Perez", "Sanchez", "Ramirez", "Torres", "Flores", "Rivera",
  "Diaz", "Cruz", "Reyes", "Morales", "Jimenez", "Vargas", "Castillo",
  "Romero", "Herrera", "Medina", "Aguilar", "Vega", "Ramos", "Mendoza",
  "Guerrero", "Silva", "Rojas", "Delgado", "Ortiz", "Castro", "Nunez",
  "Moreno", "Espinoza", "Contreras", "Sandoval", "Valdez", "Cortez",
  "Navarro", "Campos", "Soto", "Leon", "Molina", "Acosta", "Fuentes",
  "Pena", "Rios", "Miranda", "Vasquez", "Salazar", "Cabrera", "Luna",
  "Mejia", "Serrano", "Marin", "Suarez", "Zamora", "Montoya", "Pacheco",
  "Escobar", "Cardenas", "Ibarra", "Rosales", "Avila", "Figueroa", "Beltran",
  "Franco", "Gallegos", "Huerta", "Juarez", "Lara", "Macias", "Nava",
  "Ochoa", "Padilla", "Quintero", "Rangel", "Solis", "Trejo", "Uribe",
  "Velasco", "Zuniga", "Bautista", "Calderon", "Duarte", "Estrada",
];

const INSTRUMENT_SETS = [
  ["Piano"],
  ["Voice"],
  ["Guitar"],
  ["Violin"],
  ["Viola", "Violin"],
  ["Cello"],
  ["Drums", "Percussion"],
  ["Bass Guitar"],
  ["Trumpet", "Flugelhorn"],
  ["Saxophone", "Clarinet"],
  ["Flute", "Piccolo"],
  ["Ukulele", "Guitar"],
  ["Cuatro", "Guitar"],
  ["Piano", "Voice"],
  ["Guitar", "Bass Guitar"],
  ["Violin", "Piano"],
  ["Percussion", "Drums"],
  ["Music Production"],
  ["Composition", "Piano"],
  ["Early Childhood", "Piano"],
  ["Banjo", "Mandolin"],
  ["Trombone", "Trumpet"],
  ["Oboe", "English Horn"],
  ["Harp"],
  ["Upright Bass", "Bass Guitar"],
];

const LOCATIONS = [
  "Miami Beach",
  "Coral Gables",
  "Brickell",
  "Doral",
  "Kendall",
  "Coconut Grove",
  "Little Havana",
];

const EXISTING: StaffMember[] = [
  {
    id: "asm-isabella",
    heading: "Isabella",
    fullName: "Isabella Morales",
    roles: ["teacher"],
    instruments: ["Piano", "Voice"],
    bio: "Isabella Morales blends classical training with Latin pop performance.",
  },
  {
    id: "asm-rafael",
    heading: "Rafael",
    fullName: "Rafael Domínguez",
    roles: ["teacher"],
    instruments: ["Guitar", "Cuatro"],
    bio: "Rafael Domínguez teaches nylon-string guitar and traditional Venezuelan cuatro.",
  },
  {
    id: "asm-carmen",
    heading: "Carmen",
    fullName: "Carmen Ruiz",
    roles: ["teacher", "admin"],
    instruments: ["Voice"],
    title: "Voice Instructor & Studio Coordinator",
    email: "carmen@allegromusic.com",
    emailInHeading: true,
    bio: "Carmen Ruiz teaches voice and coordinates lesson schedules for all three Allegro locations.",
  },
  {
    id: "asm-luis",
    heading: "Luis",
    fullName: "Luis Ortega",
    roles: ["teacher"],
    instruments: ["Percussion", "Drums"],
    phone: "(305) 555-0714",
    phoneInBio: true,
    bio: "Luis Ortega specializes in Afro-Cuban percussion. Luis can be reached at (305) 555-0714.",
  },
  {
    id: "asm-valentina",
    heading: "Valentina",
    fullName: "Valentina Costa",
    roles: ["teacher"],
    instruments: ["Violin"],
    bio: "Valentina Costa leads our Suzuki violin program for young beginners.",
  },
  {
    id: "asm-miguel",
    heading: "Miguel A",
    fullName: "Miguel Alvarez",
    roles: ["teacher"],
    instruments: ["Trumpet", "Flugelhorn"],
    bio: "Miguel Alvarez — Miguel A on our roster — is a salsa band trumpeter.",
  },
  {
    id: "asm-patricia",
    heading: "Patricia",
    fullName: "Patricia Gomez",
    roles: ["admin"],
    title: "Business Manager",
    email: "patricia@allegromusic.com",
    phone: "(305) 555-0700",
    emailInBio: true,
    phoneInBio: true,
    bio: "Patricia Gomez handles contracts and payroll. Email patricia@allegromusic.com or call (305) 555-0700.",
  },
  {
    id: "asm-diego",
    heading: "Diego",
    fullName: "Diego Fernandez",
    roles: ["teacher"],
    instruments: ["Bass Guitar", "Upright Bass"],
    bio: "Diego Fernandez keeps the pulse in our jazz and salsa ensembles.",
  },
];

function slugify(first: string, last: string, index: number): string {
  return `asm-${first.toLowerCase()}-${last.toLowerCase()}-${index}`;
}

function generateMember(index: number): StaffMember {
  const first = FIRST_NAMES[index % FIRST_NAMES.length];
  const last = LAST_NAMES[(index * 7 + 3) % LAST_NAMES.length];
  const fullName = `${first} ${last}`;
  const instruments = INSTRUMENT_SETS[index % INSTRUMENT_SETS.length];
  const location = LOCATIONS[index % LOCATIONS.length];
  const pattern = index % 12;
  const id = slugify(first, last, index + 100);

  const base: StaffMember = {
    id,
    heading: first,
    fullName,
    roles: ["teacher"],
    instruments,
    location,
    bio: `${fullName} teaches ${instruments.join(", ")} at our ${location} studio.`,
  };

  switch (pattern) {
    case 0:
      // first name heading, full name in bio only
      return {
        ...base,
        heading: first,
        bio: `${fullName} brings years of experience teaching ${instruments[0]} to students of all ages.`,
      };
    case 1:
      // full name in heading
      return {
        ...base,
        heading: fullName,
        bio: `${fullName} is a dedicated ${instruments[0]} instructor at Allegro School of Music.`,
      };
    case 2:
      // initials
      return {
        ...base,
        heading: `${first} ${last[0]}`,
        bio: `${first.toUpperCase()} ${last[0]} — ${fullName} specializes in ${instruments.join(" and ")}.`,
      };
    case 3:
      // email in heading
      return {
        ...base,
        heading: `${first.toLowerCase()}.${last.toLowerCase()}@allegromusic.com`,
        email: `${first.toLowerCase()}.${last.toLowerCase()}@allegromusic.com`,
        emailInHeading: true,
        bio: `${fullName} teaches ${instruments[0]}. Contact via the email above.`,
      };
    case 4:
      // phone in heading
      return {
        ...base,
        heading: `(305) 555-${String(7200 + index).slice(-4)}`,
        phone: `(305) 555-${String(7200 + index).slice(-4)}`,
        phoneInHeading: true,
        bio: `${fullName} is available for ${instruments[0]} lessons. Call the number above.`,
      };
    case 5:
      // email in bio only
      return {
        ...base,
        email: `${first.toLowerCase()}.${last.toLowerCase()}@allegromusic.com`,
        emailInBio: true,
        bio: `${fullName} teaches ${instruments.join(", ")}. Reach ${first} at ${first.toLowerCase()}.${last.toLowerCase()}@allegromusic.com.`,
      };
    case 6:
      // phone in bio only
      return {
        ...base,
        phone: `(305) 555-${String(8100 + index).slice(-4)}`,
        phoneInBio: true,
        bio: `${fullName} offers ${instruments[0]} instruction. ${first} can be reached at (305) 555-${String(8100 + index).slice(-4)}.`,
      };
    case 7:
      // email and phone in bio
      return {
        ...base,
        email: `${first.toLowerCase()}.${last.toLowerCase()}@allegromusic.com`,
        phone: `(305) 555-${String(9000 + index).slice(-4)}`,
        emailInBio: true,
        phoneInBio: true,
        bio: `Contact ${fullName} at ${first.toLowerCase()}.${last.toLowerCase()}@allegromusic.com or (305) 555-${String(9000 + index).slice(-4)}.`,
      };
    case 8:
      // teacher + admin duplicate
      return {
        ...base,
        roles: ["teacher", "admin"],
        title: `${instruments[0]} Instructor & Office Support`,
        email: `${first.toLowerCase()}.${last.toLowerCase()}@allegromusic.com`,
        emailInBio: true,
        bio: `${fullName} teaches ${instruments[0]} and assists with front desk operations at ${location}.`,
      };
    case 9:
      // admin only
      return {
        ...base,
        roles: ["admin"],
        instruments: undefined,
        title: ["Registrar", "Front Desk", "Billing", "Enrollment", "Studio Manager"][index % 5],
        heading: pattern === 9 && index % 24 === 9 ? `admin${index}@allegromusic.com` : first,
        email: `admin${index}@allegromusic.com`,
        emailInHeading: index % 24 === 9,
        emailInBio: index % 24 !== 9,
        bio:
          index % 24 === 9
            ? `${fullName} handles administrative duties. Email admin${index}@allegromusic.com.`
            : `${fullName} supports daily operations at our ${location} location.`,
      };
    case 10:
      // nickname in heading, full name in bio
      return {
        ...base,
        heading: first,
        bio: `${fullName} — friends call ${first} — is a passionate ${instruments[0]} teacher.`,
      };
    case 11:
      // no contact, instruments only
      return {
        ...base,
        bio: `${fullName} performs regularly in South Florida and teaches ${instruments.join(", ")}.`,
      };
    default:
      return base;
  }
}

const GENERATED_COUNT = 100 - EXISTING.length;
const generated = Array.from({ length: GENERATED_COUNT }, (_, i) => generateMember(i));

export const allegroStaff: StaffMember[] = [...EXISTING, ...generated];
