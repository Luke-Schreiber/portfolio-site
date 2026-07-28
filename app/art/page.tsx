"use client"

import { useState } from "react"
import { ScrollableArtSection } from "../components/art-sections"
import { ChevronDown } from "lucide-react"
import { Divider } from "../components/divider"
import Image from "next/image"

const featuredArt = [
  { id: "1", title: "Sunset", description: "A vibrant sunset scene", date: "2023", imageUrl: "/placeholder.svg" },
  { id: "2", title: "Abstract", description: "An abstract composition", date: "2022", imageUrl: "/placeholder.svg" },
  { id: "3", title: "Portrait", description: "A detailed portrait", date: "2021", imageUrl: "/placeholder.svg" },
  { id: "4", title: "Landscape", description: "A serene landscape", date: "2023", imageUrl: "/placeholder.svg" },
  { id: "5", title: "Urban Life", description: "A bustling city scene", date: "2022", imageUrl: "/placeholder.svg" },
  {
    id: "6",
    title: "Nature Study",
    description: "Detailed flora and fauna",
    date: "2021",
    imageUrl: "/placeholder.svg",
  },
  { id: "7", title: "Modern Art", description: "An experimental piece", date: "2023", imageUrl: "/placeholder.svg" },
]

const graduateArt = [
  { id: "8", title: "Thesis Project", description: "Final graduate work", date: "2023", imageUrl: "/placeholder.svg" },
  { id: "9", title: "Digital Art", description: "Exploring new mediums", date: "2022", imageUrl: "/placeholder.svg" },
  { id: "10", title: "Installation", description: "Interactive art piece", date: "2022", imageUrl: "/placeholder.svg" },
  { id: "11", title: "Sculpture", description: "3D expression", date: "2021", imageUrl: "/placeholder.svg" },
  { id: "12", title: "Mixed Media", description: "Combining techniques", date: "2021", imageUrl: "/placeholder.svg" },
  {
    id: "13",
    title: "Performance Art",
    description: "Live art experience",
    date: "2020",
    imageUrl: "/placeholder.svg",
  },
  { id: "14", title: "Conceptual Art", description: "Ideas-based artwork", date: "2020", imageUrl: "/placeholder.svg" },
]

const undergraduateArt = [
  {
    id: "15",
    title: "Self Portrait",
    description: "An introspective piece",
    date: "2019",
    imageUrl: "/placeholder.svg",
  },
  { id: "16", title: "Still Life", description: "A classic arrangement", date: "2019", imageUrl: "/placeholder.svg" },
  {
    id: "17",
    title: "Landscape Study",
    description: "Exploring natural scenery",
    date: "2018",
    imageUrl: "/placeholder.svg",
  },
  { id: "18", title: "Figure Drawing", description: "Human form study", date: "2018", imageUrl: "/placeholder.svg" },
  {
    id: "19",
    title: "Color Theory",
    description: "Exploring color relationships",
    date: "2017",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "20",
    title: "Printmaking",
    description: "Experimenting with prints",
    date: "2017",
    imageUrl: "/placeholder.svg",
  },
  { id: "21", title: "Photography", description: "Black and white series", date: "2016", imageUrl: "/placeholder.svg" },
]

const highSchoolArt = [
  {
    id: "22",
    title: "First Oil Painting",
    description: "An early experiment",
    date: "2015",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "23",
    title: "Charcoal Sketch",
    description: "A study in light and shadow",
    date: "2015",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "24",
    title: "Watercolor Landscape",
    description: "Exploring the medium",
    date: "2014",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "25",
    title: "Pencil Portrait",
    description: "Developing drawing skills",
    date: "2014",
    imageUrl: "/placeholder.svg",
  },
  { id: "26", title: "Collage", description: "Mixed media exploration", date: "2013", imageUrl: "/placeholder.svg" },
  {
    id: "27",
    title: "Acrylic Painting",
    description: "Vibrant color study",
    date: "2013",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "28",
    title: "Ceramic Sculpture",
    description: "3D form exploration",
    date: "2012",
    imageUrl: "/placeholder.svg",
  },
]

const childhoodArt = [
  {
    id: "29",
    title: "Crayon Drawing",
    description: "Early artistic expression",
    date: "2005",
    imageUrl: "/placeholder.svg",
  },
  { id: "30", title: "Finger Painting", description: "Colorful abstract", date: "2006", imageUrl: "/placeholder.svg" },
  { id: "31", title: "Play-Doh Sculpture", description: "3D imagination", date: "2007", imageUrl: "/placeholder.svg" },
  {
    id: "32",
    title: "Stick Figure Family",
    description: "First portrait attempt",
    date: "2008",
    imageUrl: "/placeholder.svg",
  },
  { id: "33", title: "Macaroni Art", description: "Textural exploration", date: "2009", imageUrl: "/placeholder.svg" },
  {
    id: "34",
    title: "Watercolor Splatter",
    description: "Experimental techniques",
    date: "2010",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "35",
    title: "Crayon Resist",
    description: "Mixed media discovery",
    date: "2011",
    imageUrl: "/placeholder.svg",
  },
]

export default function ArtPage() {
  const [collapsedSections, setCollapsedSections] = useState({
    featured: false,
    graduate: false,
    undergraduate: false,
    highSchool: false,
    childhood: false,
  })

  const toggleSection = (section: keyof typeof collapsedSections) => {
    setCollapsedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <div className="w-full overflow-hidden min-h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-2xl font-semibold">Art</h1>
        <Divider className="flex-1" />
      </div>

      <CollapsibleSection
        title="Featured"
        isCollapsed={collapsedSections.featured}
        onToggle={() => toggleSection("featured")}
      >
        <ScrollableArtSection pieces={featuredArt} />
      </CollapsibleSection>

      <div className="w-full my-2">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2416_isnet-general-use-wCeEy2Foj4f6nJLw7cKhyHgvzq7amZ.png"
          alt="Decorative line divider"
          className="w-full h-auto object-contain"
        />
      </div>

      <CollapsibleSection
        title="Graduate Years"
        isCollapsed={collapsedSections.graduate}
        onToggle={() => toggleSection("graduate")}
      >
        <ScrollableArtSection pieces={graduateArt} />
      </CollapsibleSection>

      <div className="w-full my-2">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2416_isnet-general-use-wCeEy2Foj4f6nJLw7cKhyHgvzq7amZ.png"
          alt="Decorative line divider"
          className="w-full h-auto object-contain"
        />
      </div>

      <CollapsibleSection
        title="Undergraduate Years"
        isCollapsed={collapsedSections.undergraduate}
        onToggle={() => toggleSection("undergraduate")}
      >
        <ScrollableArtSection pieces={undergraduateArt} />
      </CollapsibleSection>

      <div className="w-full my-2">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2416_isnet-general-use-wCeEy2Foj4f6nJLw7cKhyHgvzq7amZ.png"
          alt="Decorative line divider"
          className="w-full h-auto object-contain"
        />
      </div>

      <CollapsibleSection
        title="High School"
        isCollapsed={collapsedSections.highSchool}
        onToggle={() => toggleSection("highSchool")}
      >
        <ScrollableArtSection pieces={highSchoolArt} />
      </CollapsibleSection>

      <div className="w-full my-2">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2416_isnet-general-use-wCeEy2Foj4f6nJLw7cKhyHgvzq7amZ.png"
          alt="Decorative line divider"
          className="w-full h-auto object-contain"
        />
      </div>

      <CollapsibleSection
        title={
          <>
            Childhood <span className="text-xs italic text-gray-500">. . . scroll back up</span>
          </>
        }
        isCollapsed={collapsedSections.childhood}
        onToggle={() => toggleSection("childhood")}
      >
        <ScrollableArtSection pieces={childhoodArt} />
      </CollapsibleSection>
    </div>
  )
}

interface CollapsibleSectionProps {
  title: React.ReactNode
  isCollapsed: boolean
  onToggle: () => void
  children: React.ReactNode
}

function CollapsibleSection({ title, isCollapsed, onToggle, children }: CollapsibleSectionProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl text-gray-400">{title}</h2>
        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-white transition-colors"
          aria-expanded={!isCollapsed}
        >
          <ChevronDown className={`w-5 h-5 transition-transform ${isCollapsed ? "transform rotate-180" : ""}`} />
        </button>
      </div>
      {!isCollapsed && children}
    </section>
  )
}

