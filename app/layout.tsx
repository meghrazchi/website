import type { Metadata, Viewport } from "next";
import { Radio_Canada_Big, Red_Hat_Text, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { versioned } from "@/lib/asset-version";
import { ThemeScript } from "@/components/layout/theme-script";

// Variable fonts, self-hosted by next/font (no runtime request to Google, no layout shift).
const headingFont = Red_Hat_Text({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

const bodyFont = Radio_Canada_Big({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

// Preloaded: the header brand and nav use mono above the fold, so discovering it
// only after the CSS parses would add a request chain (HTML → CSS → font).
const monoFont = Spline_Sans_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-code",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101214" },
    { media: "(prefers-color-scheme: light)", color: "#f7f9fb" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Senior Backend Engineer",
    "AI Platform Engineer",
    "Distributed Systems Munich",
    "Cloud-native architecture",
    "RAG",
    "Agentic AI",
    "LLM applications",
    "Microservices",
    "Kubernetes",
    "Behzad Meghrazchi",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: versioned("/brand/favicon-light.png"),
        sizes: "64x64",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: versioned("/brand/favicon-dark.png"),
        sizes: "64x64",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: versioned("/brand/apple-touch-icon.png"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage ?? "/behzad-meghrazchi-og.webp",
        type: "image/webp",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} | ${siteConfig.title}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage ?? "/behzad-meghrazchi-og.webp",
        type: "image/webp",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} | ${siteConfig.title}`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} dark h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
