import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Anton, Special_Elite, Permanent_Marker } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { portfolioData } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const typewriter = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-typewriter",
});

const marker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
});

const { personal } = portfolioData;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d0d0f",
};

export const metadata: Metadata = {
  title: `${personal.name} | ${personal.fullRole}`,
  description: `Personal portfolio of ${personal.name}, a ${personal.fullRole} specializing in local LLMs, RAG pipelines, and data analytics, with a full-stack foundation in Next.js and Spring Boot.`,
  keywords: [
    personal.name,
    "Norakpanha",
    "Data Analyst",
    "AI Engineer",
    "RAG",
    "LLM",
    "Python",
    "Full-Stack Developer",
    "HRD Intelligence",
    "SnapPOS",
    "Korea Software HRD Center",
    "React",
    "Next.js",
    "Spring Boot",
    "Phnom Penh",
    "Cambodia",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: personal.socials.github,
    title: `${personal.name} | ${personal.fullRole}`,
    description: `${personal.fullRole} specializing in local LLMs, RAG pipelines, and data analytics.`,
    siteName: `${personal.name} Portfolio`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark h-full scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${typewriter.variable} ${marker.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
