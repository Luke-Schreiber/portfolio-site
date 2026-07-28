"use client"

import { useState } from "react"

interface KeyboardKeyProps {
  letter: string
  className?: string
}

const letterUrls: Record<string, string> = {
  L: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZpVZOn8ue1pU8oqo3tftt3zYl8aMdk.png",
  U: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6ObbRfGdBYI64Svmcvo3p4khDmPWxb.png",
  K: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-XtCvP26XKqeRHemqLcfCAg2dyKjzvX.png",
  E: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6R9jB3HEwcyDWBvoncd9z1idWpaTLQ.png",
  S: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-XwWTTsTbuYGJFE39ki7j9mTN6DpSsE.png",
  C: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-K8aTP1gsQg4SjNvUSFJnM5OOni9o1G.png",
  H: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Eymh89mFOM7pBVLGaCgLq7HQ7ozKjg.png",
  R: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eqbVQnN7i07CSyLvgLeLwuI20XT6M0.png",
  I: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-DCjX9q0wsiQv8kSpLjFL8tRU5tSUqO.png",
  B: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mHYt26rdPi1G6K3A6kT62nPDTlSSxY.png",
}

export function KeyboardKey({ letter, className = "" }: KeyboardKeyProps) {
  const [isPressed, setIsPressed] = useState(false)

  return (
    <button
      className={`
        relative w-[64px] h-[64px] transition-all duration-100
        bg-transparent overflow-hidden keyboard-key
        mix-blend-hard-light dark:mix-blend-hard-light
        ${isPressed ? "transform translate-y-[2px]" : ""}
        hover:transform hover:translate-y-[2px]
        ${className}
      `}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
    >
      <div className="w-full h-full mix-blend-hard-light dark:mix-blend-hard-light">
        <div className="light:shadow-lg light:shadow-gray-400/50 rounded-lg pt-1">
          <img
            src={letterUrls[letter] || "/placeholder.svg"}
            alt={`Keyboard key ${letter}`}
            className={`
              w-full h-full object-contain 
              opacity-90
              filter grayscale brightness-125 contrast-75
              invert dark:invert-0
              light:brightness-50 light:contrast-150 light:opacity-80
              light:drop-shadow-md
              ${letter === "E" ? "scale-[1.04]" : letter === "S" ? "scale-[0.99]" : ""}
            `}
          />
        </div>
      </div>
    </button>
  )
}

