import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinBuddy - AI Behavioral Finance Companion",
  description: "Your AI-powered companion for smarter money habits",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#10b981",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-on-surface min-h-dvh overflow-x-hidden">
        <Providers>
          <div className="mx-auto max-w-md min-h-dvh relative">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
