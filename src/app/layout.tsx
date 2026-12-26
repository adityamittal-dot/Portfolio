import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Martian_Mono } from "next/font/google";
import localFont from "next/font/local";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/profile";
import "./globals.css";

// Newsreader speaks: names, headings, big numbers. It was drawn for reading
// on screens, and its optical-size axis sharpens the strokes as it grows.
// Self-hosted at weight 400 only, which is less than half the size of the
// full variable file. Licence: src/fonts/Newsreader-OFL.txt.
const newsreader = localFont({
  src: "../fonts/newsreader-latin-opsz.woff2",
  variable: "--font-newsreader",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});

// The italic is kept for lines in the first person, below the first screen.
const newsreaderItalic = localFont({
  src: "../fonts/newsreader-italic-latin-opsz.woff2",
  variable: "--font-newsreader-italic",
  weight: "400",
  style: "italic",
  adjustFontFallback: "Times New Roman",
  preload: false,
});

// Hanken Grotesk explains: everything meant to be read or clicked.
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

// Martian Mono is only for things that are typed: the console and its keys.
const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
  preload: false,
});

const TITLE = "Aditya Mittal | Full-stack engineer";
const DESCRIPTION =
  "Full-stack engineer who makes AI features hold up. Currently building SMS and WhatsApp integrations at SpringEdge. Projects, internships and failed ideas.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: TITLE,
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aditya Mittal",
  url: SITE_URL,
  jobTitle: "Trainee Software Engineer",
  worksFor: { "@type": "Organization", name: "SpringEdge", url: "https://www.springedge.com" },
  sameAs: [GITHUB_URL, LINKEDIN_URL],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f2ee" },
    { media: "(prefers-color-scheme: dark)", color: "#111315" },
  ],
};

const THEME_INIT_SCRIPT = `
  (function () {
    try {
      var stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") {
        document.documentElement.setAttribute("data-theme", stored);
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${newsreaderItalic.variable} ${hanken.variable} ${martianMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
