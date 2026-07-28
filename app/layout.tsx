import { Inter } from "next/font/google"
import "./globals.css"
import type { Metadata } from "next"
import type React from "react"
import Link from "next/link"
import { ThemeProvider } from "@/components/theme-provider"
import { NavLink } from "./components/nav-link"
import { ThemeToggle } from "./components/theme-toggle"
import { Footer } from "./components/footer"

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
    <html lang="en" className={`${inter.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm w-full">
            <div className="max-w-[1400px] mx-auto px-4 py-4 w-full flex items-center justify-between">
              <Link href="/" className="text-lg font-semibold tracking-tight">
                Luke Schreiber
              </Link>
              <nav className="flex items-center gap-6">
                <NavLink href="/projects">Projects</NavLink>
                <NavLink href="/career">Career</NavLink>
                <NavLink href="/skills">Skills</NavLink>
                <NavLink href="/art">Art</NavLink>
                <NavLink href="/blog">Blog</NavLink>
                <ThemeToggle />
              </nav>
            </div>
          </header>
          <main className="flex-1 w-full">
            <div className="max-w-[1400px] mx-auto px-4 py-8 w-full">{children}</div>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
