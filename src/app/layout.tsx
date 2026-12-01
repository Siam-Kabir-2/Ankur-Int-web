import type { Metadata } from "next";
import localFont from "next/font/local";
import { DemoProvider } from "@/providers/demo-provider";
import "./globals.css";
const manrope = localFont({ src: "./fonts/manrope.woff2", variable: "--font-manrope", display: "swap", weight: "400 800" });
const inter = localFont({ src: "./fonts/inter.ttf", variable: "--font-inter", display: "swap", weight: "400 700" });
export const metadata: Metadata = { title: { default: "Ankur International | Portland to Bangladesh", template: "%s | Ankur International" }, description: "Explore Ankur International’s published work in education, healthcare, disaster relief, and support for children and mothers. Frontend presentation demo.", robots: { index: false, follow: false }, openGraph: { title: "Ankur International", description: "Explore Ankur International’s published work in Bangladesh. Frontend presentation demo.", type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" data-scroll-behavior="smooth"><body className={`${manrope.variable} ${inter.variable}`}><a href="#main-content" className="skip-link">Skip to main content</a><DemoProvider>{children}</DemoProvider></body></html>; }
