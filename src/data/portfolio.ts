import type { Entry, Photo, Project } from "../types/portfolio";
import {
  FaGithub,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaHtml5,
  FaCss3Alt,
  FaReact,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
export const profile = {
  name: "Basanta Baskota",
  display: "Basanta",
  role: "Frontend Developer",
  location: "Nepal",
  quote:
    "I enjoy turning ideas into clean, responsive and meaningful digital experiences.",
  bio: "I'm a frontend developer from Nepal who enjoys building clean, responsive and user-friendly websites. I love exploring new technologies, improving my development skills and turning creative ideas into working digital experiences.",
  github: "https://github.com/Basantabaskota2003",
  linkedin: "https://www.linkedin.com/in/basanta-baskota-483358391/",
  instagram: "",
  facebook: "",
  portrait: "",
  aboutPhoto: "",
  email: "",
  phone: "",
  resume: "",
  languages: "",
  interests: "",
  educationSummary: "",
};
export const socials = (
  [
    ["GitHub", profile.github, FaGithub],
    ["LinkedIn", profile.linkedin, FaLinkedin],
    ["Instagram", profile.instagram, FaInstagram],
    ["Facebook", profile.facebook, FaFacebook],
  ] as const
).filter((s) => s[1]);
export const education: Entry[] = [];
export const experience: Entry[] = [];
export const achievements: Entry[] = [];
export const photos: Photo[] = [];
export const navigation = [
  "Home",
  "About",
  "Skills",
  "Projects",
  ...(education.length || experience.length ? ["Journey"] : []),
  "Gallery",
];
export const skills = [
  ["React", FaReact, "Library", "#087fa3"],
  ["TypeScript", SiTypescript, "Language", "#3178c6"],
  ["JavaScript", SiJavascript, "Language", "#e2bc00"],
  ["HTML5", FaHtml5, "Markup", "#ef5028"],
  ["CSS3", FaCss3Alt, "Styling", "#236abf"],
  ["Tailwind CSS", SiTailwindcss, "Styling", "#049abc"],
  ["Vite", SiVite, "Build tool", "#764aff"],
  ["GitHub", FaGithub, "Source hosting", "#101010"],
] as const;
export const marquee = [
  "Frontend Development",
  "Responsive Design",
  "JavaScript",
  "TypeScript",
  "Web Development",
  "Creative Interfaces",
];
const images = (id: string, count = 2) =>
  Array.from(
    { length: count },
    (_, i) => "images/projects/" + id + i + ".webp",
  );
const ts = ["React", "TypeScript", "Vite"];
const js = ["React", "JavaScript", "Tailwind CSS"];
export const projects: Project[] = [
  {
    name: "Pharmacy Web UI",
    repo: "pharmacy",
    description:
      "A neighborhood pharmacy website that puts services, contact details and a call button within easy reach.",
    tags: ts,
    features: [
      "Service cards",
      "About and contact sections",
      "Direct call link",
    ],
    images: images("pharmacy"),
    demo: "https://pharmacy-omega-two.vercel.app",
  },
  {
    name: "AstroPro Clone",
    repo: "astropro-clone",
    description:
      "A learning recreation of Astroship Pro, built around reusable feature cards and a pricing comparison.",
    tags: ts,
    features: ["Pricing table", "Blog cards", "Contact form layout"],
    images: images("pro"),
    demo: "https://astropro-clone.vercel.app",
  },
  {
    name: "AstroClone React",
    repo: "astroclone-react",
    description:
      "A learning recreation of Astroship that connects a landing page, blog and pricing pages with React Router.",
    tags: [...ts, "SCSS"],
    features: ["Feature and Pro routes", "Blog article view", "Pricing cards"],
    images: images("astro"),
  },
  {
    name: "Let's Learn",
    repo: "lets-learn",
    description:
      "A school administration interface for managing students, teachers and courses.",
    tags: js,
    features: [
      "Registration and login",
      "Student and teacher forms",
      "Course editing routes",
    ],
    images: images("learn"),
  },
  {
    name: "Cortex Bot",
    repo: "Cortex-bot-",
    description:
      "A chat interface with a conversation sidebar and dedicated library and file views.",
    tags: [...ts, "SCSS"],
    features: [
      "Sign-in screen",
      "Message list and input",
      "Chat history search interface",
    ],
    images: images("bot", 1),
  },
  {
    name: "Student Management System",
    repo: "student-management-system",
    description:
      "A related version of Let's Learn with dashboard routes for attendance, shifts and expenses.",
    tags: js,
    features: [
      "Login and registration",
      "Student and staff attendance views",
      "Shift and expense routes",
    ],
    images: images("student"),
    demo: "https://student-management-system-sand-beta.vercel.app",
  },
];
export const services = [
  [
    "Frontend Development",
    "I build React interfaces from reusable components, from navigation menus to service cards.",
    "pharmacy",
  ],
  [
    "Responsive Web Design",
    "I adapt layouts and spacing so content stays readable on phones, tablets and desktops.",
    "astropro-clone",
  ],
  [
    "UI Implementation",
    "I translate designs into working buttons, forms and page layouts.",
    "astroclone-react",
  ],
  [
    "Website Development",
    "I connect pages with client-side routing so visitors can move between related tasks.",
    "lets-learn",
  ],
  [
    "Personal Projects",
    "I explore new interaction patterns through independent builds, including chat and library views.",
    "Cortex-bot-",
  ],
];
