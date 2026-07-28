"use client"

import { useState } from "react"
import { Mail, Github, Linkedin } from "lucide-react"

export function Footer() {
  const [copySuccess, setCopySuccess] = useState<string | null>(null)

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopySuccess(type)
      setTimeout(() => setCopySuccess(null), 2000) // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <footer className="sticky bottom-0 z-50 bg-background/80 backdrop-blur-sm w-full">
      <div className="max-w-[1400px] mx-auto px-4 py-3 w-full">
        <div className="flex items-center justify-end">
          <div className="flex space-x-4 mr-4">
            <button
              onClick={() => copyToClipboard("lucasjschreiber@gmail.com", "email")}
              className="hover:text-gray-600 dark:hover:text-gray-300 relative"
              aria-label="Copy email address to clipboard"
            >
              <Mail className="w-6 h-6" />
              {copySuccess === "email" && (
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded">
                  Copied!
                </span>
              )}
            </button>
            <a
              href="https://www.linkedin.com/in/luke-schreiber-11ab671b7/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Visit Luke's LinkedIn profile"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/Luke-Schreiber"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Visit Luke's GitHub profile"
            >
              <Github className="w-6 h-6" />
            </a>
          </div>
          <span className="text-xl">Get In Touch</span>
        </div>
      </div>
    </footer>
  )
}

