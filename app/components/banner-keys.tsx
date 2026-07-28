"use client"

import { KeyboardKey } from "./keyboard-key"
import { useEffect, useState } from "react"

interface BannerKeysProps {
  mainKeysVisible: boolean
  availableWidth: number
}

export function BannerKeys({ mainKeysVisible, availableWidth }: BannerKeysProps) {
  const [scale, setScale] = useState(0.6)

  useEffect(() => {
    const idealWidth = (13 * 64 + 16) * 0.6 // 13 keys, each 64px wide, plus 16px space, at 60% size
    const newScale = Math.min(0.6, (availableWidth - 16) / idealWidth) // 16px buffer
    setScale(newScale)
  }, [availableWidth])

  return (
    <div
      className={`
        flex gap-[2px] transition-opacity duration-300 absolute left-[calc(64px+0.25rem)]
        mix-blend-hard-light brightness-75 contrast-125 
        ${mainKeysVisible ? "opacity-0 pointer-events-none" : "opacity-100"}
      `}
      style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}
    >
      <KeyboardKey letter="L" />
      <KeyboardKey letter="U" />
      <KeyboardKey letter="K" />
      <KeyboardKey letter="E" />
      <div className="w-4" /> {/* Space between LUKE and SCHREIBER */}
      <KeyboardKey letter="S" />
      <KeyboardKey letter="C" />
      <KeyboardKey letter="H" />
      <KeyboardKey letter="R" />
      <KeyboardKey letter="E" />
      <KeyboardKey letter="I" />
      <KeyboardKey letter="B" />
      <KeyboardKey letter="E" />
      <KeyboardKey letter="R" />
    </div>
  )
}

