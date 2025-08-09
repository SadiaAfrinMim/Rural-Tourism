"use client"

import useEmblaCarousel from "embla-carousel-react"
import Image from "next/image"
import Link from "next/link"

const stories = [
  {
    img: "/river-cruise-village-boat.png",
    title: "Barisal river notes",
    excerpt: "A dusk ride through backwaters and birdsong.",
  },
  {
    img: "/artisan-weaving-workshop.png",
    title: "Tangail craft stories",
    excerpt: "Learning loom rhythms with local weavers.",
  },
  {
    img: "/bangladesh-tea-garden-walk.png",
    title: "Tea country mornings",
    excerpt: "Mist, tea, and homestyle breakfasts.",
  },
  {
    img: "/village-homestay-courtyard.png",
    title: "Courtyard kitchens",
    excerpt: "Cooking, laughter, and firefly nights.",
  },
]

export default function StoriesSlider() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" })
  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container flex gap-4">
          {stories.map((s) => (
            <article
              key={s.title}
              className="embla__slide relative min-w-0 flex-[0_0_88%] sm:flex-[0_0_48%] lg:flex-[0_0_32%]"
            >
              <div className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-neutral-900">
                <div className="relative h-44 w-full">
                  <Image
                    src={s.img || "/placeholder.svg"}
                    alt={s.title}
                    fill
                    sizes="(min-width:1024px) 32vw, 88vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[#2E7D32]">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.excerpt}</p>
                  <Link href="/blog" className="mt-3 inline-block text-sm text-[#2DBCC5]">
                    Read story →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
