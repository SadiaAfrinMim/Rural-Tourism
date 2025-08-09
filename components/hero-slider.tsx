"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import Link from "next/link"

const slides = [
  {
    image: "/images/hero-1.png",
    title: "Wake to tea garden sunrises",
    desc: "Live with hosts and wander emerald rows in Sreemangal.",
  },
  {
    image: "/images/hero-2.png",
    title: "Golden hour river journeys",
    desc: "Slow cruises through village backwaters at dusk.",
  },
  {
    image: "/images/hero-3.png",
    title: "Quiet fields and bird songs",
    desc: "Unplug in the heartlands with community-led stays.",
  },
]

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4500 })])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return
    const sel = () => setIndex(emblaApi.selectedScrollSnap())
    emblaApi.on("select", sel)
    sel()
  }, [emblaApi])

  return (
    <section className="relative overflow-hidden">
      <div className="embla relative">
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container flex">
            {slides.map((s, i) => (
              <div key={i} className="embla__slide relative min-w-0 flex-[0_0_100%]">
                <div className="relative h-[72vh] min-h-[440px] w-full">
                  <Image
                    src={s.image || "/placeholder.svg"}
                    alt={s.title}
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute inset-0 p-4">
                    <div className="mx-auto flex h-full max-w-6xl items-end pb-10">
                      <div className="max-w-xl text-white">
                        <div className="flex items-center gap-1 text-[#2DBCC5]">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star key={j} className="h-4 w-4 fill-[#2DBCC5] text-[#2DBCC5]" />
                          ))}
                          <span className="ml-2 text-xs opacity-90">Loved by conscious travelers</span>
                        </div>
                        <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-6xl">{s.title}</h1>
                        <p className="mt-3 text-base opacity-90">{s.desc}</p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <Link href="/packages">
                            <Button className="bg-[#2E7D32] hover:bg-[#256628] text-white">Explore Packages</Button>
                          </Link>
                          <Link href="/book">
                            <Button
                              variant="outline"
                              className="border-[#F2C21A] text-white hover:bg-[#F2C21A]/10 bg-transparent"
                            >
                              Book a Tour
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <button
          aria-label="Previous slide"
          onClick={() => emblaApi?.scrollPrev()}
          className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/70 p-2 backdrop-blur hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5 text-[#0B4D3A]" />
        </button>
        <button
          aria-label="Next slide"
          onClick={() => emblaApi?.scrollNext()}
          className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/70 p-2 backdrop-blur hover:bg-white"
        >
          <ChevronRight className="h-5 w-5 text-[#0B4D3A]" />
        </button>

        {/* Dots */}
        <div className="pointer-events-none absolute bottom-4 left-0 right-0 z-10 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full transition ${index === i ? "bg-[#F2C21A]" : "bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
