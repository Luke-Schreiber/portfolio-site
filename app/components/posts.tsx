import Link from "next/link"

type Post = {
  id: string
  title: string
  date: string
  slug: string
}

const posts: Post[] = [
  {
    id: "1",
    title: "Embracing Vim: The Unsung Hero of Code Editors",
    date: "April 9, 2024",
    slug: "embracing-vim",
  },
  {
    id: "2",
    title: "Spaces vs. Tabs: The Indentation Debate Continues",
    date: "April 8, 2024",
    slug: "spaces-vs-tabs",
  },
  {
    id: "3",
    title: "The Power of Static Typing in Programming",
    date: "April 7, 2024",
    slug: "static-typing",
  },
]

export function BlogPosts() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {posts.map((post) => (
        <article key={post.id} className="space-y-1">
          <div className="text-sm text-gray-400">{post.date}</div>
          <Link href={`/blog/${post.slug}`} className="block">
            <h2 className="text-lg text-gray-200 hover:text-white">{post.title}</h2>
          </Link>
          <Link href={`/blog/${post.slug}`} className="text-xs text-gray-500 hover:text-gray-400">
            Read more
          </Link>
        </article>
      ))}
    </div>
  )
}

