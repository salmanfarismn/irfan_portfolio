import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salman Faris | MERN Stack Developer",
  description: "Backend-focused MERN Stack developer specializing in Node.js, Express, and API development. Open to backend roles.",
  keywords: ["MERN", "Backend Developer", "Node.js", "Express", "React", "MongoDB", "PostgreSQL"],
  authors: [{ name: "Salman Faris" }],
  openGraph: {
    title: "Salman Faris | MERN Stack Developer",
    description: "Backend-focused MERN Stack developer specializing in Node.js, Express, and API development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-slate-950 text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
