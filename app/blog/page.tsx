import { Divider } from "../components/divider"

export default function BlogPage() {
  return (
    <div className="w-full overflow-hidden min-h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-2xl font-semibold">Blog</h1>
        <Divider className="flex-1" />
        <p className="text-gray-500 dark:text-gray-400 italic mt-4">I don't have much to say yet . . .</p>
      </div>
      {/* Blog content will be added here in the future */}
    </div>
  )
}

