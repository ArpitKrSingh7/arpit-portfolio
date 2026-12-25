import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "./lib/data";
import { pageMetadata } from "./lib/metadata";
import { ThemeProvider } from "./components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    description:
      "Arpit Kumar Singh is a full-stack and GenAI engineer studying at IIITDM Kancheepuram. Explore web platforms, AI tools and client websites.",
  }),
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arpit Kumar Singh | IIITDM | Full-Stack & GenAI Engineer",
    template: "%s | Arpit Kumar Singh",
  },
  keywords: [
    "Arpit Kumar Singh",
    "Arpit Kumar Singh IIITDM",
    "Arpit IIITDM",
    "IIITDM Kancheepuram",
    "IIITDM student",
    "Full-Stack Developer",
    "GenAI Engineer",
    "Next.js",
    "Node.js",
    "TypeScript",
    "RAG",
    "portfolio",
    "web developer",
  ],
  authors: [{ name: "Arpit Kumar Singh" }],
  creator: "Arpit Kumar Singh",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="relative isolate min-h-full flex flex-col bg-background text-foreground">
        <div className="page-backdrop" aria-hidden="true" />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange={true}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
