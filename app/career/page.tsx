import { CareerSection } from "../components/career-section"
import { Divider } from "../components/divider"
import { EducationSection } from "../components/education-section"

export default function CareerPage() {
  return (
    <div className="w-full overflow-hidden min-h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-2xl font-semibold">Career</h1>
        <Divider className="flex-1" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Work Experience</h2>
        <CareerSection />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Education</h2>
        <EducationSection />
      </section>
    </div>
  )
}

