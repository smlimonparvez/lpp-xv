import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { PrefsProvider } from "@/components/providers/prefs";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: "S M Limon Parvez — Developer, researcher, founder, educator",
  description: "Full-stack developer in Dhaka with a background in folklore research. Explore four paths into my work.",
};
export const viewport: Viewport = { themeColor: "#06080d" };

// Sets the saved theme before paint to avoid a flash.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><PrefsProvider>{children}</PrefsProvider></body>
    </html>
  );
}
