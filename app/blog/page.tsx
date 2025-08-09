import Link from "next/link"

const posts = [
  {
    slug: "slow-travel-bd",
    title: "What Slow Travel Means in Bangladesh",
    excerpt: "A traveler’s guide to mindful journeys in our tea gardens and river lands.",
  },
  {
    slug: "craft-stories",
    title: "Craft Stories: Tangail Looms",
    excerpt: "Meet the weavers and learn how your stay sustains heritage.",
  },
  {
    slug: "community-revenue",
    title: "Where Your Money Goes",
    excerpt: "Understanding fair revenue sharing with village hosts.",
  },
]

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold text-[#0B4D3A]">Blog</h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.slug} className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#2E7D32]">{p.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            <Link href={"/blog/" + p.slug} className="mt-3 inline-block text-sm text-[#2DBCC5]">
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
