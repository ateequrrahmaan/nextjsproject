import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "brand-identity",
    number: "01",
    title: "Brand Identity",
    subtitle: "Visual systems built to last.",
    description:
      "Building visual systems that give brands a clear and memorable presence across physical and digital touchpoints.",
    tags: ["Brand Strategy", "Visual System", "Typography", "Design Systems"],
    icon: "palette",
  },
  {
    id: "ui-ux-design",
    number: "02",
    title: "UI/UX Design",
    subtitle: "Interfaces designed around people.",
    description:
      "Designing thoughtful, accessible interfaces engineered around real user behavior and core business objectives.",
    tags: ["Product Design", "User Research", "Prototyping", "Design Systems"],
    icon: "layout",
  },
  {
    id: "web-development",
    number: "03",
    title: "Web Development",
    subtitle: "Fast, accessible digital experiences.",
    description:
      "Turning strong concepts into performant, accessible, and scalable web platforms using modern web standards.",
    tags: ["Next.js", "TypeScript", "Performance", "Frontend Engineering"],
    icon: "code",
  },
  {
    id: "digital-strategy",
    number: "04",
    title: "Digital Strategy",
    subtitle: "Creative thinking with direction.",
    description:
      "Connecting creative vision with practical technical execution to move ambitious products and businesses forward.",
    tags: ["Product Architecture", "UX Audit", "Growth Strategy", "Technical Planning"],
    icon: "compass",
  },
];
