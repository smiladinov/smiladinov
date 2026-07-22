import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://smiladinov.com";
const TITLE = "Stefan Miladinović | Senior Software Engineer & SaaS Founder";
const DESCRIPTION =
  "Senior Software Engineer and SaaS founder from Amsterdam, Netherlands. Coding since 16, roughly $2M to $3M in value shipped, now leading AI at Digital Bricks. I build systems that hold real money, not resume lines.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Stefan Miladinović",
  },
  description: DESCRIPTION,
  applicationName: "Stefan Miladinović",
  authors: [{ name: "Stefan Miladinović", url: SITE_URL }],
  creator: "Stefan Miladinović",
  publisher: "Stefan Miladinović",
  keywords: [
    "Stefan Miladinović",
    "Senior Software Engineer",
    "SaaS Founder",
    "AI Engineer",
    "Digital Bricks",
    "DAISI",
    "GhostClipper",
    "BURGIR",
    "Solana",
    "Web3",
    "Full Stack Developer",
    "Software Architect",
    "Amsterdam",
    "Serbia",
    "TypeScript",
    "Next.js",
    "AI Platform",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Stefan Miladinović",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    firstName: "Stefan",
    lastName: "Miladinović",
    username: "smiladinov",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@stmiladinovx",
    site: "@stmiladinovx",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Stefan Miladinović",
  url: SITE_URL,
  image: "https://avatars.githubusercontent.com/u/187542390?v=4",
  jobTitle: "Senior Software Engineer",
  description: DESCRIPTION,
  worksFor: {
    "@type": "Organization",
    name: "Digital Bricks",
    url: "https://digitalbricks.ai",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Amsterdam",
    addressCountry: "NL",
  },
  email: "mailto:stmiladinovicc@gmail.com",
  knowsAbout: [
    "Software Engineering",
    "SaaS",
    "Artificial Intelligence",
    "System Architecture",
    "TypeScript",
    "Next.js",
  ],
  sameAs: [
    "https://github.com/smiladinov",
    "https://www.linkedin.com/in/smiladinov",
    "https://x.com/stmiladinovx",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
