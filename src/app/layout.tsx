import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const LOGO_ICON_URL =
  "https://itechss.net/wp-content/uploads/2025/01/headerlogo-removebg-preview.png";

export const metadata: Metadata = {
  title: "iTechss | People, Process & Product Innovation",
  description:
    "IT consulting, corporate skill-up programs, and enterprise software solutions.",
  icons: {
    icon: [
      {
        url: LOGO_ICON_URL,
        type: "image/png",
      },
    ],
    shortcut: LOGO_ICON_URL,
    apple: LOGO_ICON_URL,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}