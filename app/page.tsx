import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export default function Home() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500">
      <h1 className={`${inter.className} text-4xl md:text-6xl font-bold text-white text-center px-4 animate-pulse`}>
        This site is currently in development
      </h1>
    </div>
  )
}

