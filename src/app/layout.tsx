import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jerald Reyes — AI Automation & Full-Stack Engineer",
  description:
    "AI Automation & Full-Stack Engineer building real-time Voice AI SaaS, React Native mobile apps, self-hosted n8n production workflows, and Laravel/Next.js systems.",
  openGraph: {
    title: "Jerald Reyes — AI Automation & Full-Stack Engineer",
    description:
      "Live demos: FrontDesk AI (Real-Time Voice SaaS), SnapLedger Mobile (Android APK + Gemini Vision OCR), and 5 Production n8n AI Systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
