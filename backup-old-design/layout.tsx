import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import AnimationProvider from "@/components/providers/AnimationProvider";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Loader from "@/components/animations/Loader";
import ScrollProgress from "@/components/animations/ScrollProgress";
import EdgeShrink from "@/components/animations/EdgeShrink";
import PageTransitionProvider from "@/components/providers/PageTransitionProvider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// TODO: replace with the real domain once deployed.
const SITE_URL = "https://example.com";
const TITLE = `${profile.name} | Portfolio`;
const DESCRIPTION = `Portofolio ${profile.name}, ${profile.role}.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${profile.name}` },
  description: DESCRIPTION,
  applicationName: TITLE,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: TITLE,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07060b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <AnimationProvider>
          <SmoothScrollProvider>
            <PageTransitionProvider>
            <Loader />
            <ScrollProgress />
            <EdgeShrink />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </PageTransitionProvider>
          </SmoothScrollProvider>
        </AnimationProvider>
      </body>
    </html>
  );
}