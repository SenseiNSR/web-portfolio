import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MotionProvider } from "@/components/providers/MotionProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "optional",
});

const SITE_URL = "https://web-portfolio-sand-eight.vercel.app";
const DESCRIPTION =
  "Portfolio of Nahar Singh Rana — Computer Science & Engineering student building AI/ML systems, computer vision apps and full-stack software.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nahar Singh Rana | AI/ML & Software Developer",
  description: DESCRIPTION,
  authors: [{ name: "Nahar Singh Rana" }],
  keywords: [
    "Nahar Singh Rana",
    "portfolio",
    "AI/ML",
    "computer vision",
    "machine learning",
    "full-stack developer",
    "VIT Bhopal",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Nahar Singh Rana",
    title: "Nahar Singh Rana | AI/ML & Software Developer",
    description: DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nahar Singh Rana | AI/ML & Software Developer",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#171A1F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased text-metallic-100">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
