import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NoMoreFights — Pick food without fighting",
  description:
    "A simple pass-the-phone voting app to decide what to eat as a group.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-20">
        <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-card-border">
          <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
            <h1 className="text-lg font-bold text-primary-dark">
              NoMoreFights
            </h1>
            <span className="text-xs text-muted">
              Pick food without fighting
            </span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-lg flex-1 px-4 py-6">
          {children}
        </main>
        <NavBar />
      </body>
    </html>
  );
}
