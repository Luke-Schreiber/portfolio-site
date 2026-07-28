import Link from "next/link"

interface TechBubbleProps {
  name: string
  link: string
}

export function TechBubble({ name, link }: TechBubbleProps) {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block px-2 py-0.5 mr-2 mb-2 text-sm rounded-full transition-colors duration-200
           bg-gray-100 text-gray-700 hover:bg-gray-200
           dark:bg-[#1f1f1f] dark:text-gray-400 dark:hover:bg-[#333333]"
    >
      {name}
    </Link>
  )
}

