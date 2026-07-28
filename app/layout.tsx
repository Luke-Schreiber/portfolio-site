import { Inter } from "next/font/google"
import "./globals.css"
import type { Metadata } from "next"
import type React from "react" // Import React

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Luke Schreiber - Software Engineer",
  description: "Portfolio and blog of Luke Schreiber, Software Engineer",
  icons: {
    icon: "/favicon.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}

