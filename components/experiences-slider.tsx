"use client"

import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"

const items = [
  { img: "/experience-1.png", title: "Homestay meals", tag: "Food" },
  { img: "/experience-2.png", title: "Forest trek", tag: "Nature" },
  { img: "/experience-3.png", title: "Handloom weaving", tag: "Craft" },
  { img: "/experience-4.png", title: "River boat", tag: "Water" },
]

export default function ExperiencesSlider() {
  const [emblaRef] = useEmblaCarousel({ dragFree: true, containScroll: "trimSnaps", loop: true })
  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container flex gap-4">
          {items.map((x) => (
            <div
              key={x.title}
              className="embla__slide relative min-w-0 flex-[0_0_80%] sm:flex-[0_0_48%] lg:flex-[0_0_24%]"
            >
              <div className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="relative h-48 w-full">
                  <Image
                    src={x.img || "/placeholder.svg"}
                    alt={x.title}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-[#2DBCC5]">{x.tag}</div>
                  <div className="text-lg font-semibold text-[#0B4D3A]">{x.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
