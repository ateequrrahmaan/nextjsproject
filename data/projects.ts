import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "nova",
    number: "01",
    title: "NOVA",
    category: "Digital Product",
    filterCategory: "product",
    description:
      "A next-generation financial telemetry product designed for clarity and speed under high data density.",
    year: "2026",
    image: "/images/portfolio/project-01.jpg",
    featured: true,
    tags: ["Product Design", "Design System", "Web Application"],
  },
  {
    id: "mono",
    number: "02",
    title: "MONO",
    category: "Brand Identity",
    filterCategory: "branding",
    description:
      "Comprehensive architectural studio identity, editorial guidelines, and physical stationery design.",
    year: "2025",
    image: "/images/portfolio/project-02.jpg",
    featured: false,
    tags: ["Visual Identity", "Typography", "Art Direction"],
  },
  {
    id: "arc",
    number: "03",
    title: "ARC",
    category: "E-commerce",
    filterCategory: "ecommerce",
    description:
      "Minimalist e-commerce digital flagship focused on spatial lighting solutions and seamless checkout UX.",
    year: "2025",
    image: "/images/portfolio/project-03.jpg",
    featured: false,
    tags: ["Headless Commerce", "UI/UX Design", "Next.js"],
  },
  {
    id: "atlas",
    number: "04",
    title: "ATLAS",
    category: "Web Experience",
    filterCategory: "web",
    description:
      "Interactive digital platform showcasing typographic art compositions and custom web micro-animations.",
    year: "2025",
    image: "/images/portfolio/project-04.jpg",
    featured: false,
    tags: ["Creative Development", "WebGL & CSS", "Art Direction"],
  },
  {
    id: "frame",
    number: "05",
    title: "FRAME",
    category: "Digital Platform",
    filterCategory: "product",
    description:
      "Modular design systems dashboard empowering distributed teams to manage enterprise UI tokens seamlessly.",
    year: "2024",
    image: "/images/portfolio/project-05.jpg",
    featured: true,
    tags: ["Design System", "Frontend Engineering", "SaaS Interface"],
  },
];
