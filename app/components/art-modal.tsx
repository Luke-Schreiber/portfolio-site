import { useEffect, useRef, useState, useCallback } from "react"
import type { ArtPiece } from "./art-sections"
import { X, ChevronLeft, ChevronRight, Download, Maximize, ArrowUpRight } from "lucide-react"
import type React from "react"

interface ArtModalProps {
  piece: ArtPiece
  onClose: () => void
  onNavigate: (direction: "next" | "prev") => void
  pieces: ArtPiece[]
  onAllArtClick: () => void
}

export function ArtModal({ piece, onClose, onNavigate, pieces, onAllArtClick }: ArtModalProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(pieces.findIndex((p) => p.id === piece.id))
  const modalRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  const [zoom, setZoom] = useState(1)
  const [panX, setPanX] = useState(0)
  const [panY, setPanY] = useState(0)
  const [isPanning, setIsPanning] = useState(false)
  const [lastTouchDistance, setLastTouchDistance] = useState<number | null>(null)
  const [isScrolling, setIsScrolling] = useState(false)
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null)
  const lastScrollTime = useRef<number>(0)
  const scrollThreshold = 500 // ms

  useEffect(() => {
    setIsVisible(true)
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onNavigate("prev")
      if (e.key === "ArrowRight") onNavigate("next")
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [onClose, onNavigate])

  useEffect(() => {
    const preventDefault = (e: WheelEvent | TouchEvent) => e.preventDefault()
    document.addEventListener("wheel", preventDefault, { passive: false })
    document.addEventListener("touchmove", preventDefault, { passive: false })
    return () => {
      document.removeEventListener("wheel", preventDefault)
      document.removeEventListener("touchmove", preventDefault)
    }
  }, [])

  useEffect(() => {
    const index = pieces.findIndex((p) => p.id === piece.id)
    setCurrentIndex(index)
  }, [piece, pieces])

  function handleClose(e: React.MouseEvent) {
    e.stopPropagation()
    setIsVisible(false)
    setTimeout(onClose, 300)
  }

  const handleArrowNavigation = useCallback(
    (direction: "next" | "prev") => {
      onNavigate(direction)
      resetZoomAndPan()
    },
    [onNavigate],
  )

  function handleDownload(e: React.MouseEvent, url: string) {
    e.stopPropagation()
    window.open(url, "_blank")
  }

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault()
      e.stopPropagation()

      const currentTime = new Date().getTime()
      if (currentTime - lastScrollTime.current < scrollThreshold) {
        return
      }
      lastScrollTime.current = currentTime

      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        // Horizontal scrolling
        setIsScrolling(true)
        if (e.deltaX > 0) {
          onNavigate("next")
        } else {
          onNavigate("prev")
        }
        setTimeout(() => setIsScrolling(false), 300) // Match this with your transition duration
      } else {
        // Vertical scrolling (zoom)
        const delta = e.deltaY * -0.01
        const newZoom = Math.min(Math.max(zoom + delta, 1), 5)
        setZoom(newZoom)
      }
    },
    [zoom, onNavigate],
  )

  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    setIsPanning(true)
  }, [])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (isPanning) {
        if ("touches" in e) {
          const touch = e.touches[0]
          setPanX((prev) => prev + touch.clientX - (e.target as HTMLElement).offsetLeft)
          setPanY((prev) => prev + touch.clientY - (e.target as HTMLElement).offsetTop)
        } else {
          setPanX((prev) => prev + (e as React.MouseEvent).movementX)
          setPanY((prev) => prev + (e as React.MouseEvent).movementY)
        }
      }
    },
    [isPanning],
  )

  const handleMouseUp = useCallback(() => {
    setIsPanning(false)
    setLastTouchDistance(null)
  }, [])

  function resetZoomAndPan() {
    setZoom(1)
    setPanX(0)
    setPanY(0)
  }

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
      onClick={handleClose}
      onWheel={(e) => e.preventDefault()}
    >
      <div
        ref={modalRef}
        className="max-w-6xl w-full h-[80vh] mx-4 border border-white rounded-lg overflow-hidden group relative flex flex-col"
        onClick={(e) => {
          e.stopPropagation()
        }}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 z-30"
        >
          <X size={32} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleArrowNavigation("prev")
          }}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 z-30"
        >
          <ChevronLeft size={48} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleArrowNavigation("next")
          }}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 z-30"
        >
          <ChevronRight size={48} />
        </button>
        <div className="absolute top-4 left-4 z-30 flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onAllArtClick()
            }}
            className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 flex items-center"
          >
            <span className="hover:underline group">
              All Art
              <ArrowUpRight
                size={16}
                className="inline-block ml-1 transform transition-transform group-hover:-translate-y-1"
              />
            </span>
          </button>
          <button
            onClick={(e) => {
              handleDownload(e, pieces[currentIndex].imageUrl)
            }}
            className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2"
          >
            <Download size={24} />
          </button>
          <button
            onClick={resetZoomAndPan}
            className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2"
          >
            <Maximize size={24} />
          </button>
        </div>
        <div className="w-full h-full flex flex-col relative">
          <div
            className="absolute inset-0 overflow-hidden cursor-move"
            style={{ touchAction: "none" }}
            onWheel={handleWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchMove={handleMouseMove}
            onTouchEnd={handleMouseUp}
          >
            <div
              style={{
                transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
                transition: isScrolling ? "none" : "transform 0.3s ease-out",
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src={pieces[currentIndex].imageUrl || "/placeholder.svg"}
                alt={pieces[currentIndex].title}
                className="max-w-full max-h-full object-contain"
                style={{
                  width: "auto",
                  height: "auto",
                  transition: isScrolling ? "none" : "opacity 0.3s ease-out",
                  opacity: isScrolling ? 0.5 : 1,
                }}
                draggable={false}
              />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 bg-black bg-opacity-0 group-hover:bg-opacity-50 text-center z-20 transition-all duration-300 opacity-0 group-hover:opacity-100">
            <h2 className="text-2xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              {pieces[currentIndex].title}
            </h2>
            <p className="text-lg text-gray-300 mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
              {pieces[currentIndex].description}
            </p>
            <p className="text-md text-gray-400 mt-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
              {pieces[currentIndex].date}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

