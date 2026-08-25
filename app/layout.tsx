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

export const metadata: Metadata = {
  metadataBase: new URL("https://dustinshiers.dev"),
  title: "Dustin Shiers — Systems, AI & Automation",
  description:
    "Practical AI workflows, resilient infrastructure, and thoughtful automation by Dustin Shiers.",
  openGraph: {
    title: "Dustin Shiers — Systems, AI & Automation",
    description:
      "Practical AI workflows, resilient infrastructure, and thoughtful automation by Dustin Shiers.",
    url: "/",
    siteName: "Dustin Shiers",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Dustin Shiers — Systems, AI and Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dustin Shiers — Systems, AI & Automation",
    description:
      "Practical AI workflows, resilient infrastructure, and thoughtful automation by Dustin Shiers.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
