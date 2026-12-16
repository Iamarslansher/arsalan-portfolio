import { Poppins, Inter } from "next/font/google";
import { MotionConfig } from "framer-motion";
import DeveloperSchema from "@/components/DeveloperSchema";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://arsalan-portfolio-pied.vercel.app/";
const siteTitle = "Arsalan Sher | Frontend & MERN Stack Developer";
const siteDescription =
  "Explore Arsalan Sher's frontend and MERN stack projects, skills, and experience building responsive web applications with React, Next.js, Node.js, and MongoDB.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Arsalan Sher",
    "Frontend Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Web Developer Karachi Pakistan",
    "React portfolio",
    "MERN stack projects",
  ],
  authors: [{ name: "Arsalan Sher" }],
  creator: "Arsalan Sher",
  icons: {
    icon: [{ url: "/icon.png", sizes: "256x256", type: "image/png" }],
    shortcut: ["/icon.png"],
    apple: [{ url: "/icon.png", sizes: "256x256", type: "image/png" }],
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Arsalan Sher Portfolio",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Arsalan Sher — Frontend and MERN Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-banner.png",
        alt: "Arsalan Sher — Frontend and MERN Stack Developer",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="bg-bg text-text antialiased noise-bg">
        <DeveloperSchema />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
