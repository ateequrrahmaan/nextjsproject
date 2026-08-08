import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FORM. — Digital Experiences, Thoughtfully Made.",
  description:
    "FORM. is an independent digital design and development studio creating thoughtful brands, websites, and digital experiences.",
  keywords: [
    "Design Agency",
    "Digital Studio",
    "UI/UX Design",
    "Web Development",
    "Brand Identity",
    "Next.js",
  ],
  authors: [{ name: "FORM. Studio" }],
  openGraph: {
    title: "FORM. — Digital Experiences, Thoughtfully Made.",
    description:
      "FORM. is an independent digital studio creating thoughtful brands, web experiences, and digital products.",
    url: "https://form.studio",
    siteName: "FORM.",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FORM. — Digital Experiences, Thoughtfully Made.",
    description:
      "Independent digital studio creating thoughtful brands, web platforms, and digital products.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F3EE" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitializerScript = `
  (function() {
    try {
      var storedTheme = localStorage.getItem('form-theme');
      var supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (storedTheme === 'dark' || (!storedTheme && supportDarkMode)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sansFont.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializerScript }} />
      </head>
      <body className="font-sans bg-[var(--background)] text-[var(--foreground)] antialiased selection:bg-[var(--accent)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
