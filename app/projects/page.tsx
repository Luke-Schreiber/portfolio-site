import { ProjectsSection } from "../components/projects-section"
import { Divider } from "../components/divider"

export default function ProjectsPage() {
  return (
    <div className="w-full overflow-hidden min-h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-2xl font-semibold">Projects</h1>
        <Divider className="flex-1" />
      </div>
      <ProjectsSection />
    </div>
  )
}

