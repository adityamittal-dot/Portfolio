import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/profile";
import "./globals.css";

// Archivo: a sturdy grotesque with a width axis, closer to the type of a
// printed test report than to the default developer-tool sans.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Martian Mono carries every identifier (file names, tags, data) at a
// narrow width, and the oversized numerals at its widest, heaviest cut:
// figures that read like numbers stencilled on a machine.
const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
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
      className={`${archivo.variable} ${martianMono.variable}`}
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
