"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { NavDivider } from "./nav-divider"
import type React from "react"

interface NavLinkProps {
  href: string
  children: React.ReactNode
}

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link href={href} className="relative group nav-link">
      {children}
      <NavDivider
        className={`absolute left-0 right-0 -bottom-[3px] nav-divider-animation
          ${isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}
          group-hover:scale-x-100 group-hover:opacity-100
          transition-all duration-300 ease-out origin-center`}
      />
    </Link>
  )
}

