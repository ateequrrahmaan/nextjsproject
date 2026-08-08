export type ProjectCategory = "all" | "branding" | "product" | "web" | "ecommerce";

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: "layout" | "palette" | "code" | "compass";
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  filterCategory: ProjectCategory;
  description: string;
  year: string;
  image: string;
  featured?: boolean;
  tags: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}
