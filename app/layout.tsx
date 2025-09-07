import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Spectral } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

const spectral = Spectral({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-spectral",
})

export const metadata: Metadata = {
  title: "Emojot - AI That Understands. Acts. Learns.",
  description:
    "Transform every customer conversation into a growth opportunity with Emojot's intelligent conversational AI platform.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${spectral.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
