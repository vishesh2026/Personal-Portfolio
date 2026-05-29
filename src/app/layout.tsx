import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "@/../utils/ScrollToTopButton";
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Vishesh Kumawat | Full Stack Developer & Software Developer",
  description:
    "Explore the portfolio of Vishesh Kumawat, a Professional Full Stack Developer specializing in MERN stack, AI Automation, and modern web solutions and ethical hacking. Built for performance and user experience.",
  keywords: [
    "Vishesh Kumawat",
    "Full Stack Developer",
    "Next.js Portfolio",
    "AI Automation",
    "Software Engineer",
    "Ethical Hacker",
  ],
  authors: [{ name: "Vishesh Kumawat" }],
  openGraph: {
    title: "Vishesh Kumawat | Personal Portfolio",
    description:
      "Full Stack Developer & AI Automation Expert — Building the future of the web.",
    url: "", // add link here
    siteName: "Vishesh Kumawat Portfolio",
    images: [
      {
        url: "/Website-overview.png",
        width: 1200,
        height: 630,
        alt: "Vishesh Kumawat Portfolio Overview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishesh Kumawat | Full Stack Developer",
    description: "Building modern web applications and AI automations.",
    images: ["/Website-overview.png"],
  },
  robots: {
    index: true,
    follow: true,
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
        <Navbar />
        <main className="text-white">
          <div className="container">{children}</div>
        </main>
        <ScrollToTopButton />
        <Footer />
      </body>
    </html>
  );
}
