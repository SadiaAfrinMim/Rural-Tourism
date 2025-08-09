import Link from "next/link"
import Reveal from "./reveal"

const posts = [
  {
    slug: "tea-country-guide",
    title: "Tea Country: A Mindful Guide",
    excerpt: "Sreemangal’s emerald slopes, homestyle kitchens and the art of slowing down.",
  },
  {
    slug: "village-craft-stories",
    title: "Village Craft Stories",
    excerpt: "Looms, clay and the people behind every handmade piece.",
  },
  {
    slug: "river-sunset-notes",
    title: "River Sunset Notes",
    excerpt: "Boats, birds and stories from the water’s edge.",
  },
]

export default function BlogPreview() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {posts.map((p, i) => (
        <Reveal key={p.slug} delay={i * 120}>
          <article className="h-full rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-neutral-900">
            <h3 className="text-lg font-semibold text-[#2E7D32]">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            <Link href={"/blog/" + p.slug} className="mt-3 inline-block text-sm text-[#2DBCC5]">
              Read more →
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  )
}
