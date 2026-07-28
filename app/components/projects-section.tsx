"use client"

import Link from "next/link"
import { useState, type ReactNode } from "react"
import { TechBubble } from "./tech-bubble"

const LinkWithArrow = ({ href, text }: { href: string; text: ReactNode }) => (
  <Link href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center group">
    {typeof text === "string" ? <span className="hover:underline">{text}</span> : text}
    <span className="ml-1 transition-transform duration-300 ease-in-out group-hover:-translate-y-1">↗</span>
  </Link>
)

const TeamMember = ({ name, description, link }: { name: string; description: string; link?: string }) => {
  const content = (
    <>
      <span className="hover:underline">
        {name} <span className="text-gray-500 dark:text-gray-500">- </span>
        <span className="italic text-gray-500 dark:text-gray-500">{description}</span>
      </span>
      {link && (
        <span className="ml-1 opacity-0 group-hover:opacity-100 transition-all duration-300 inline-block group-hover:-translate-y-1">
          ↗
        </span>
      )}
    </>
  )

  if (link) {
    return (
      <Link href={link} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center">
        {content}
      </Link>
    )
  }

  return <span className="group inline-flex items-center">{content}</span>
}

export function ProjectsSection({ className = "" }: { className?: string }) {
  const [showTeam, setShowTeam] = useState(false)
  const [showTeamLines, setShowTeamLines] = useState(false)

  return (
    <section className={`${className} py-4 mb-8`}>
      <h3 className="text-xl mb-2 glossy-text">Featured</h3>
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="relative w-full md:col-span-1 cursor-pointer transition-transform duration-300 ease-in-out hover:-translate-y-1">
          <Link href="https://loonsw.sci.utah.edu/" target="_blank" rel="noopener noreferrer">
            <div className="relative bg-black rounded-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/loon-screenshot.jpg-l5k9tdrzM9cDkeVBsNbpNff8QEwW6z.jpeg"
                alt="Cancer Cell Microscopy Software Interface showing cell analysis and data visualization"
                className="w-full h-auto max-w-full max-h-[300px] object-contain"
                loading="eager"
              />
            </div>
          </Link>
        </div>
        <div className="md:col-span-2 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between mb-2">
            <Link
              href="https://loonsw.sci.utah.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center transition-all duration-300 ease-in-out hover:-translate-y-1"
            >
              <h4 className="text-xl font-semibold group-hover:underline decoration-gray-500 underline-offset-4">
                Cancer Cell Software <i>- Loon</i>
              </h4>
              <span className="ml-3 text-gray-500 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center pt-[3px]">
                <span className="text-sm">demo</span>
                <span className="text-lg ml-1">↗</span>
              </span>
            </Link>
            <p className="text-lg text-gray-500 italic transition-all duration-300 group-hover:translate-x-12">
              Contributing Developer, One Year
            </p>
          </div>
          <div className="flex items-center text-lg text-gray-600 dark:text-gray-400 mb-2">
            <p className="flex items-center justify-between pb-2 border-b border-gray-300 dark:border-gray-700 w-full">
              <span className="flex items-center space-x-4">
                <LinkWithArrow href="https://loonsw.sci.utah.edu/" text="Demo" />
                <LinkWithArrow href="https://www.youtube.com/watch?v=mA6H4-i04g4" text="Video" />
                <LinkWithArrow href="https://vdl.sci.utah.edu/publications/2024_vis_aardvark/" text="About" />
                <LinkWithArrow href="https://ieeexplore.ieee.org/document/10670500" text="Paper" />
                <LinkWithArrow href="https://github.com/visdesignlab/loonar/tree/dev" text="Source" />
                <button
                  onClick={() => {
                    setShowTeam(!showTeam)
                    if (!showTeam) {
                      setTimeout(() => setShowTeamLines(true), 50)
                    } else {
                      setShowTeamLines(false)
                    }
                  }}
                  className="hover:underline"
                >
                  Team
                </button>
              </span>
              <LinkWithArrow
                href="https://ieeevis.org/year/2024/program/awards/awards"
                text={
                  <span className="flex items-center">
                    <span role="img" aria-label="award badge" className="mr-2 opacity-50">
                      🏅
                    </span>
                    <span className="hover:underline">IEEE VIS 2024 Best Paper Award</span>
                  </span>
                }
              />
            </p>
          </div>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${showTeam ? "max-h-96" : "max-h-0"}`}
          >
            <div className="pt-2 pb-4 mb-4 relative text-gray-600 dark:text-gray-400">
              <div
                className={`absolute bottom-0 left-0 right-0 h-px bg-gray-300 dark:bg-gray-700 transition-all duration-300 ${
                  showTeamLines ? "w-full" : "w-0"
                }`}
              ></div>
              <h5 className="font-semibold mb-1 underline">Authors</h5>
              <ul className="space-y-1">
                <li>
                  <TeamMember
                    name="Devin Lange, PhD"
                    description="Postdoctoral Researcher, Harvard Medical School"
                    link="https://www.devinlange.com/"
                  />
                </li>
                <li>
                  <TeamMember
                    name="Alexander Lex, PhD"
                    description="Associate Professor, University of Utah"
                    link="https://vdl.sci.utah.edu/team/lex/"
                  />
                </li>
                <li>
                  <TeamMember
                    name="Robert Judson-Torres, PhD"
                    description="Researcher, Huntsman Cancer Institute"
                    link="https://www.judsontorreslab.org/rob-judson-torres"
                  />
                </li>
                <li>
                  <TeamMember
                    name="Thomas A. Zangle, PhD"
                    description="Associate Professor, University of Utah"
                    link="https://zanglelab.che.utah.edu/"
                  />
                </li>
              </ul>
              <h5 className="font-semibold mt-4 mb-2 underline">Contributors</h5>
              <ul className="space-y-1">
                <li>
                  <span className="inline-flex items-center">
                    Luke Schreiber, HBS{" "}
                    <span className="text-gray-500 dark:text-gray-500"> - Software Engineer, SCII</span>
                    <span className="ml-2 text-sm text-gray-500 self-center">(Me)</span>
                  </span>
                </li>
                <li>
                  <TeamMember
                    name="Brian C. Bollen, PhD"
                    description="Former Senior Software Engineer, SCII"
                    link="https://www.briancbollen.com/"
                  />
                </li>
              </ul>
            </div>
          </div>
          <div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Loon / Aardvark is a cell microscopy visualization software used by{" "}
              <LinkWithArrow
                href="https://healthcare.utah.edu/huntsmancancerinstitute/"
                text="Huntsman Cancer Institute"
              />{" "}
              researchers. Designed for multi-view exploratory analysis of{" "}
              <i>
                <strong>millions</strong>
              </i>{" "}
              of cell data points. We aim to improve data visualization systems for cell microscopy so researchers can
              more effectively analyse, clean, and communicate their large-scale datasets.
            </p>
          </div>
          <div className="mt-auto">
            <div className="flex flex-wrap">
              <TechBubble name="Vue.js" link="https://vuejs.org/" />
              <TechBubble name="Quasar" link="https://quasar.dev/" />
              <TechBubble name="TypeScript" link="https://www.typescriptlang.org/" />
              <TechBubble name="Mosaic" link="https://idl.uw.edu/mosaic/" />
              <TechBubble name="Django" link="https://www.djangoproject.com/" />
              <TechBubble name="MySQL" link="https://www.mysql.com/" />
              <TechBubble name="Celery" link="https://docs.celeryq.dev/en/stable/" />
              <TechBubble name="Redis" link="https://redis.io/" />
              <TechBubble name="DuckDB" link="https://duckdb.org/" />
              <TechBubble name="MinIO" link="https://min.io/" />
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes shine {
          to {
            background-position: 200% center;
          }
        }
        .glossy-text {
          background: linear-gradient(
            90deg,
            rgba(80, 80, 80, 1) 0%,
            rgba(120, 120, 120, 1) 45%,
            rgba(160, 160, 160, 1) 50%,
            rgba(120, 120, 120, 1) 55%,
            rgba(80, 80, 80, 1) 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          text-fill-color: transparent;
          background-size: 200% auto;
          animation: shine 5s linear infinite;
        }
      `}</style>
    </section>
  )
}

