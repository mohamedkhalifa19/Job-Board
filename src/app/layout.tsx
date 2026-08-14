import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// design.md typography: Geist for headings, Inter for body/UI.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HireFlow — Find your next role",
    template: "%s | HireFlow",
  },
  description:
    "HireFlow connects candidates, recruiters, and companies in one modern hiring platform.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "HireFlow",
    description:
      "HireFlow connects candidates, recruiters, and companies in one modern hiring platform.",
    siteName: "HireFlow",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-background font-body text-on-surface">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
