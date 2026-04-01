import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "@/styles/globals.css"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Fatema Zohra Prottyasha",
  description:
    "Portfolio of Fatema Zohra Prottyasha — CSE Lecturer, Researcher in ML, Computer Vision, and NLP.",
  keywords: ["machine learning", "computer vision", "NLP", "researcher", "portfolio"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#0f1117] text-[#f1f5f9] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
