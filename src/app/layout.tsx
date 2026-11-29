import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";
import Cursor from "@/components/Cursor";
import SymbolRain from "@/components/SymbolRain";
import CodeBackdrop from "@/components/CodeBackdrop";
import LivingWall from "@/components/LivingWall";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Fayroz Tasnim Rowza | Junior MERN-stack AI Engineer",
  description:
    "Portfolio of Fayroz Tasnim Rowza, a junior AI engineer and MERN-stack developer from Dhaka.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body>
        <CodeBackdrop />
        <SymbolRain />
        <Navbar />
        {children}
        <Footer />
        <Cursor />
        <LivingWall />
        {/* If JavaScript is off, do not hide the sections behind the wall */}
        <noscript>
          <style>{`.wall,.wall-ring,.wall-flash{display:none}`}</style>
        </noscript>
      </body>
    </html>
  );
}
