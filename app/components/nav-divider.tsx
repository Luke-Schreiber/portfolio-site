interface NavDividerProps {
  className?: string
}

export function NavDivider({ className = "" }: NavDividerProps) {
  return (
    <div
      className={`${className} nav-divider`}
      style={{
        backgroundImage: `url(${encodeURI("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/paintgreenscreen_u2net-h8aFcEz24IZb1WVPXX4UyFmy6K4rb7.png")})`,
        backgroundSize: "110% 150%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        height: "3px",
        width: "100%",
        filter: "contrast(150%) invert(100%) brightness(40%)",
      }}
    />
  )
}

