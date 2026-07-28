import { Divider } from "../components/divider"

export default function SkillsPage() {
  return (
    <div className="w-full overflow-hidden min-h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-2xl font-semibold">Skills</h1>
        <Divider className="flex-1" />
      </div>
      <div className="space-y-8">
        <div className="bg-white/5 dark:bg-[#000000]/5 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Languages</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Python (7 years)</li>
            <li>JavaScript/TypeScript (4 years)</li>
            <li>Java (4 years)</li>
            <li>C (4 years)</li>
            <li>C# (4 years)</li>
            <li>HTML (4 years)</li>
            <li>CSS (4 years)</li>
            <li>R (4 years)</li>
            <li>SQL (4 years)</li>
          </ul>
        </div>
        <div className="bg-white/5 dark:bg-[#000000]/5 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Analytics</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Excel (4 years)</li>
            <li>Tableau (4 years)</li>
            <li>SQL (4 years)</li>
            <li>R (4 years)</li>
            <li>Java (4 years)</li>
            <li>D3 (4 years)</li>
            <li>TensorFlow (4 years)</li>
            <li>PyTorch (4 years)</li>
            <li>SciPy (4 years)</li>
            <li>NumPy (4 years)</li>
          </ul>
        </div>
        <div className="bg-white/5 dark:bg-[#000000]/5 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Web Development</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Node.js (4 years)</li>
            <li>Vue (4 years)</li>
            <li>Angular (4 years)</li>
            <li>React (4 years)</li>
            <li>AWS (4 years)</li>
            <li>DevOps (4 years)</li>
          </ul>
        </div>
        <div className="bg-white/5 dark:bg-[#000000]/5 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Interpersonal Skills</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Clear, detailed, effective communication</li>
            <li>Proven record of results-oriented teamwork</li>
          </ul>
        </div>
        <div className="bg-white/5 dark:bg-[#000000]/5 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Additional Skills</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Microsoft Office</li>
            <li>Adobe Creative Suite</li>
            <li>Git</li>
            <li>Colab</li>
            <li>Jira</li>
            <li>Jupyter</li>
            <li>Visual Art</li>
            <li>Video Editing</li>
          </ul>
        </div>
        <div className="bg-white/5 dark:bg-[#000000]/5 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Certifications</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Certification A - Brief description</li>
            <li>Certification B - Brief description</li>
            <li>Certification C - Brief description</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

