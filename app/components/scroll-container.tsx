"use client"

import type React from "react"
import { useRef, useEffect } from "react"

interface ScrollContainerProps {
  children: React.ReactNode
  className?: string
}

export function ScrollContainer({ children, className = "" }: ScrollContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      container.classList.add("scrolling")

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(() => {
        container.classList.remove("scrolling")
      }, 1000)
    }

    container.addEventListener("scroll", handleScroll)

    return () => {
      container.removeEventListener("scroll", handleScroll)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <div ref={containerRef} className={`custom-scrollbar ${className}`}>
      {children}
    </div>
  )
}

