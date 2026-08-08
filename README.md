# FORM. — Digital Design Agency Homepage

A modern, editorial, and performant homepage built for **FORM.**, an independent digital design & engineering studio. Developed as a frontend evaluation task for a Next.js Developer Internship role.

---

## Overview

This project demonstrates strong frontend engineering fundamentals, intentional UI/UX design sense, modern Next.js 14+ App Router practices, clean TypeScript architecture, and deliberate micro-interactions. 

Rather than relying on generic AI templates or bloated UI libraries, the visual direction focuses on:
- **Editorial Typography**: Large expressive headings paired with clean sans-serif body copy.
- **Restrained Color Palette**: Warm off-white background (`#F5F3EE`), deep charcoal text (`#171717`), and a warm terracotta accent (`#D94826`).
- **Asymmetrical Layouts**: Dynamic composition for hero preview cards and portfolio project grids.
- **Subtle Motion**: Accessible, lightweight entrance animations and hover states that enhance user experience.

---

## Core Sections

1. **Hero**: Editorial studio eyebrow, headline, dual primary/secondary action buttons, agency metrics, and an asymmetric studio composition visual.
2. **Services**: Numbered interactive service rows (`01 Brand Identity`, `02 UI/UX Design`, `03 Web Development`, `04 Digital Strategy`) featuring hover highlights and tech stack tags.
3. **Portfolio**: An asymmetric portfolio grid showcasing 5 fictional agency projects (`NOVA`, `MONO`, `ARC`, `ATLAS`, `FRAME`) with Next/Image optimization and category filter controls.
4. **Contact**: A frontend-validated contact form with client state management, live character counter, accessibility attributes (`aria-invalid`, `aria-describedby`), and confirmation feedback.

---

## Bonus Features

- **Dark / Light Theme System**: Flash-free theme switcher with persistent `localStorage` preference and accessible navbar toggle.
- **Portfolio Category Filtering**: Client-side category tabs (`ALL`, `BRANDING`, `PRODUCT`, `WEB`, `E-COMMERCE`) with smooth Framer Motion layout animations.
- **Scroll-Aware Navigation**: `IntersectionObserver` section detection highlighting active navigation links dynamically.
- **Enhanced Contact Form UX & Accessibility**: Live character counter (`0 / 500`), explicit WAI-ARIA validation alerts, and loading/reset states.
- **Refined Motion System**: Viewport-triggered scroll reveals with `prefers-reduced-motion` compliance.
- **Custom 404 Page**: Editorial `app/not-found.tsx` matching FORM. studio design tokens.
- **SEO & Image Optimization**: OpenGraph & Twitter metadata cards, responsive `sizes`, `priority` image loading for above-the-fold content.

---

## Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router, Server Components by default)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (Subtle UX entrance transitions & reduced-motion support)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Font Optimization**: `next/font` with `Plus_Jakarta_Sans`

---

## Project Structure

```
nextjsproject/
├── app/
│   ├── favicon.ico
│   ├── globals.css          # CSS Variables & dark/light theme tokens
│   ├── layout.tsx           # SEO metadata, font config, & inline theme script
│   ├── not-found.tsx        # Custom editorial 404 error page
│   └── page.tsx             # Clean main page composition
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Scroll-aware navigation & theme toggle integration
│   │   └── Footer.tsx       # Studio summary, navigation, & copyright
│   ├── sections/
│   │   ├── Hero.tsx         # Primary hero section with scroll anchor
│   │   ├── Services.tsx     # Numbered capability rows with scroll reveal
│   │   ├── Portfolio.tsx    # Interactive category filtering portfolio grid
│   │   └── Contact.tsx      # ARIA-accessible contact form with character counter
│   └── ui/
│       ├── Button.tsx       # Accessible multi-variant button primitive
│       ├── Container.tsx    # Responsive max-w-7xl layout wrapper
│       ├── SectionHeading.tsx # Reusable editorial section header
│       └── ThemeToggle.tsx  # Accessible dark/light mode toggle
├── data/
│   ├── services.ts          # Structured services dataset
│   └── projects.ts          # Structured portfolio projects dataset with category filters
├── types/
│   └── index.ts             # TypeScript interfaces & ProjectCategory union
├── lib/
│   └── utils.ts             # Tailwind class merging helper
├── public/
│   └── images/
│       ├── portfolio/       # 5 portfolio image assets
│       └── general/         # Studio hero composition asset
├── README.md
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd nextjsproject
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

---

## Production Build & Verification

To test the optimized production build and verify zero TypeScript or ESLint errors:

```bash
# Run ESLint check
npm run lint

# Run Next.js production build
npm run build

# Start production server
npm run start
```

---

## Design & Engineering Decisions

1. **Server vs. Client Components**:
   - Static sections (`Hero.tsx`, `Services.tsx`, `Footer.tsx`) utilize Server Components where optimal.
   - Interactive handles (`Navbar.tsx` for scroll-aware state & theme toggle, `Portfolio.tsx` for filter state, `Contact.tsx` for form state) isolate `"use client"`.

2. **Contact Form Implementation**:
   - Includes client-side validation, live character counting, and WAI-ARIA error alerts (`aria-invalid`, `aria-describedby`, `role="alert"`). It provides an immediate inline success confirmation state.

3. **Accessibility & Reduced Motion**:
   - Semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) are used throughout.
   - Form inputs include explicit `<label>` tags with matching `htmlFor` identifiers.
   - CSS rules automatically respect `prefers-reduced-motion` for users with motion sensitivity.
