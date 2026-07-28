"use client"

import { useEffect, useRef } from "react"
import { KeyboardKey } from "./keyboard-key"

interface FloatingKeysProps {
  onVisibilityChange: (isVisible: boolean) => void
  className?: string
}

export function FloatingKeys({ onVisibilityChange, className = "" }: FloatingKeysProps) {
  const keysRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        onVisibilityChange(entry.isIntersecting)
      },
      {
        threshold: 0.1,
      },
    )

    if (keysRef.current) {
      observer.observe(keysRef.current)
    }

    return () => observer.disconnect()
  }, [onVisibilityChange])

  return (
    <div ref={keysRef} className={`flex flex-col gap-5 ${className}`}>
      <div className="flex gap-1">
        <KeyboardKey letter="L" />
        <KeyboardKey letter="U" />
        <KeyboardKey letter="K" />
        <KeyboardKey letter="E" />
      </div>
      <div className="flex gap-1 ml-8">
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
    </div>
  )
}

