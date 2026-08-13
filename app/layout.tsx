import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LeadChat from "./lead-chat";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vantelo Studio — Digital tools for real business needs",
  description: "Websites and simple digital tools that help businesses get contacted, booked and paid.",
  icons: { icon: "/vantelo-studio-avatar.png", shortcut: "/vantelo-studio-avatar.png", apple: "/vantelo-studio-avatar.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${mono.variable}`}>{children}<LeadChat /></body></html>;
}
