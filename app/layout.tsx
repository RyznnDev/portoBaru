import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./hero.css";
import "./stats.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ryan Eka Faizal — Portofolio",
  description: "Mahasiswa Informatika dengan fokus Penetration Tester.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme'),l=localStorage.getItem('lang');document.documentElement.dataset.theme=t==='light'?'light':'dark';document.documentElement.lang=l==='en'?'en':'id'}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.lang='id'}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
