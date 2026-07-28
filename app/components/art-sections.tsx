"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { ArtModal } from "./art-modal"
import { useRouter } from "next/navigation"

const scrollbarStyles = `
.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #0D0D0D;
  border-radius: 4px;
}
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #0D0D0D transparent;
}
`

export type ArtPiece = {
  id: string
  title: string
  description: string
  date: string
  imageUrl: string
}

function ArtPieceCard({ piece, onClick }: { piece: ArtPiece; onClick: () => void }) {
  return (
    <div className="flex-shrink-0 w-64 mr-6">
      <div className="mb-2 h-64 relative cursor-pointer flex justify-center" onClick={onClick}>
        <Image
          src={piece.imageUrl || "/placeholder.svg"}
          alt={piece.title}
          className="object-contain w-auto h-full"
          width={256}
          height={256}
        />
      </div>
      <h3 className="text-lg font-semibold">{piece.title}</h3>
      <p className="text-sm text-gray-400">{piece.description}</p>
      <p className="text-xs text-gray-500">{piece.date}</p>
    </div>
  )
}

export function ScrollableArtSection({ pieces }: { pieces: ArtPiece[] }) {
  const router = useRouter()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [selectedPiece, setSelectedPiece] = useState<ArtPiece | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (scrollRef.current && scrollRef.current.contains(e.target as Node)) {
        e.preventDefault()
        scrollRef.current.scrollLeft += e.deltaY
      }
    }

    const currentScrollRef = scrollRef.current
    if (currentScrollRef) {
      currentScrollRef.addEventListener("wheel", handleWheel, { passive: false })
    }

    return () => {
      if (currentScrollRef) {
        currentScrollRef.removeEventListener("wheel", handleWheel)
      }
    }
  }, [])

  const openModal = (piece: ArtPiece) => {
    setSelectedPiece(piece)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
  }

  const navigateModal = (direction: "next" | "prev") => {
    const currentIndex = pieces.findIndex((p) => p.id === selectedPiece?.id)
    let newIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1
    if (newIndex < 0) newIndex = pieces.length - 1
    if (newIndex >= pieces.length) newIndex = 0
    setSelectedPiece(pieces[newIndex])
  }

  return (
    <div className="overflow-hidden">
      <style jsx global>
        {scrollbarStyles}
      </style>
      <div ref={scrollRef} className="flex overflow-x-auto pb-4 custom-scrollbar -mx-4 px-4">
        <div className="flex">
          {pieces.map((piece) => (
            <ArtPieceCard key={piece.id} piece={piece} onClick={() => openModal(piece)} />
          ))}
        </div>
      </div>
      {modalOpen && selectedPiece && (
        <ArtModal
          piece={selectedPiece}
          onClose={closeModal}
          onNavigate={navigateModal}
          pieces={pieces}
          onAllArtClick={() => {
            closeModal()
            router.push("/art")
          }}
        />
      )}
    </div>
  )
}

