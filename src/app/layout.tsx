import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
    { media: "(prefers-color-scheme: light)", color: "#f6f8fc" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.fullName} | Flutter Developer & Mobile Application Developer`,
    template: `%s | ${profile.fullName}`,
  },
  description:
    "Portfolio of Abhishek Raj Sharma — Flutter Developer based in Noida, India with 1+ year of experience building cross-platform mobile applications, Firebase integrations, REST APIs, WebSockets, Laravel Reverb, and real-time live-streaming apps.",
  keywords: [
    "Abhishek Raj Sharma",
    "Flutter Developer",
    "Mobile Application Developer",
    "Real-Time Application Developer",
    "Dart",
    "Firebase",
    "REST APIs",
    "WebSockets",
    "Laravel Reverb",
    "Kliff RTC",
    "Redis",
    "Noida Flutter Developer",
    "Cross-Platform Mobile Development",
  ],
  authors: [{ name: profile.fullName, url: profile.socials.github }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: profile.siteUrl,
    siteName: `${profile.fullName} — Portfolio`,
    title: `${profile.fullName} | Flutter Developer`,
    description:
      "Building scalable mobile applications and real-time digital experiences with Flutter, Dart, Firebase, REST APIs, WebSockets, and Kliff RTC.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} | Flutter Developer`,
    description:
      "Flutter Developer specializing in cross-platform mobile apps, Firebase, REST APIs, WebSockets, and real-time communication.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: profile.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--fg)] antialiased selection:bg-sky-500/25 selection:text-sky-900 dark:selection:text-cyan-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
