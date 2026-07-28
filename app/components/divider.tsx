interface DividerProps {
  className?: string
}

export function Divider({ className = "" }: DividerProps) {
  return (
    <div
      className={`${className} divider`}
      style={{
        backgroundImage: `url(${encodeURI("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/paintgreenscreen_u2net-h8aFcEz24IZb1WVPXX4UyFmy6K4rb7.png")})`,
        backgroundSize: "110% 100%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        height: "18px",
        width: "100%",
        filter: "contrast(120%) invert(100%) brightness(50%)",
        transform: "translateY(-2px)",
      }}
    />
  )
}

