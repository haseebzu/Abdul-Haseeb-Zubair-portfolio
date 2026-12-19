import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-site"
});

export const metadata: Metadata = {
  title: "Abdul Haseeb Zubair | Full-Stack Engineer (Next.js, Node.js, Python, AI)",
  description:
    "Abdul Haseeb Zubair is a full-stack engineer with 2 years of experience building SaaS, business software, and AI applications with Next.js, React, Node.js, Python (FastAPI), OpenAI, Gemini, and Grok. Available for remote roles."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.variable}>
        {children}
      </body>
    </html>
  );
}
