"use client"

import { FloatingKeys } from "./components/floating-keys"
import { Divider } from "./components/divider"
import { ProjectsSection } from "./components/projects-section"
import { CareerSection } from "./components/career-section"
import { EducationSection } from "./components/education-section"

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      <section className="py-8 mb-8">
        <FloatingKeys onVisibilityChange={() => {}} className="mb-6" />
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
          Software Engineer with a background in Data Science. I build data visualization tools, web
          applications, and everything in between.
        </p>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <Divider className="flex-1" />
        </div>
        <ProjectsSection />
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-2xl font-semibold">Career</h2>
          <Divider className="flex-1" />
        </div>
        <CareerSection showFullCareerLink />
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-2xl font-semibold">Education</h2>
          <Divider className="flex-1" />
        </div>
        <EducationSection />
      </section>
    </div>
  )
}
