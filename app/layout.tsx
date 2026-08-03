import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import LanguageProvider from "@/components/LanguageProvider";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "VEDROCARE — Compassionate Home Care Services in Kurukshetra",
  description:
    "Professional day care & night care staff for patients and elderly, plus medical equipment on rent or purchase. Serving Kurukshetra, Karnal, Pehowa, Kaithal and surrounding areas.",
  keywords:
    "home care, day care staff, night care, patient care, elderly care, hospital bed on rent, oxygen machine rent, Kurukshetra, Karnal, Kaithal, Pehowa",
  openGraph: {
    title: "VEDROCARE — Compassionate Home Care Services",
    description:
      "Professional caregiving and medical equipment — trusted by 1000+ families in Haryana.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="min-h-screen antialiased bg-white dark:bg-slate-900 transition-colors duration-300">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
