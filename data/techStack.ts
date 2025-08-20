export interface TechLogo {
  name: string;
  logo: string;
}

// Core Languages
export const JavaScriptLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg";
export const TypeScriptLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg";
export const HTMLLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg";
export const CSSLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg";

// Frameworks & Libraries
export const ReactLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg";
export const NextLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg";
export const TailwindLogo: string =
  "https://cdn.simpleicons.org/tailwindcss";
export const ViteLogo: string = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg"

// Backend & Databases
export const NodeLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg";
export const ExpressLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg";
export const MongoLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg";
export const FirebaseLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg";
export const SupabaseLogo: string =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg";

// APIs
export const RestApiLogo: string =
  "https://img.icons8.com/external-flat-juicy-fish/344/external-api-coding-and-development-flat-flat-juicy-fish.png";

// Full Tech Stack Array
export const techStack: TechLogo[] = [
  { name: "JavaScript", logo: JavaScriptLogo },
  { name: "TypeScript", logo: TypeScriptLogo },
  { name: "HTML5", logo: HTMLLogo },
  { name: "CSS3", logo: CSSLogo },
  { name: "React", logo: ReactLogo },
  { name: "Next.js", logo: NextLogo },
  { name: "Vite", logo: ViteLogo },
  { name: "Tailwind CSS", logo: TailwindLogo },
  { name: "Node.js", logo: NodeLogo },
  { name: "Express", logo: ExpressLogo },
  { name: "MongoDB", logo: MongoLogo },
  { name: "Firebase", logo: FirebaseLogo },
  { name: "Supabase", logo: SupabaseLogo },
  { name: "REST APIs", logo: RestApiLogo },
];