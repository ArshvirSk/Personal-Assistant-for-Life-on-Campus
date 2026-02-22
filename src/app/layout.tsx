import { AppSidebar } from "@/components/app-sidebar";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TokenCleaner } from "@/components/token-cleaner";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { Suspense } from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "P.A.L. — Personal Assistant for Life on Campus",
  description:
    "AI-powered onboarding agent for engineering college students. Smart document verification, RAG-powered chat, and social matching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <ThemeProvider>
          <TokenCleaner />
          <div className="flex min-h-screen bg-background">
            <Suspense
              fallback={
                <div className="hidden w-64 flex-col border-r border-border/40 bg-card/50 md:flex sticky top-0 h-screen" />
              }
            >
              <AppSidebar />
            </Suspense>
            <div className="flex-1 flex flex-col min-w-0">
              <Navbar />
              <main className="flex-1 w-full mx-auto">{children}</main>
            </div>
          </div>
        </ThemeProvider>
        <Suspense fallback={null}>
          <VisualEditsMessenger />
        </Suspense>
      </body>
    </html>
  );
}
