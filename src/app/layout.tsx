import type { Metadata } from "next";
import { Inter, Fira_Code, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Harsh Kumar Chaurasia | Developer Portfolio",
  description:
    "Portfolio of Harsh Kumar Chaurasia, a Software Developer and AI/ML Enthusiast specializing in creating exceptional digital experiences.",
  openGraph: {
    title: "Harsh Kumar Chaurasia | Developer Portfolio",
    description:
      "Software Developer and AI/ML Enthusiast specializing in creating exceptional digital experiences.",
    type: "website",
    locale: "en_US",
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
      data-scroll-behavior="smooth"
      className={`dark ${inter.variable} ${firaCode.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans relative">
        {/* Noise overlay */}
        <div className="noise-bg" aria-hidden="true" />
        {/* Main content */}
        {children}
      </body>
    </html>
  );
}
