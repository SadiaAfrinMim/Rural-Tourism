"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Leaf, Star, Trees } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e7f7f5] via-[#F2F2E9] to-white dark:from-[#0c1f19] dark:via-neutral-900 dark:to-neutral-950">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#2DBCC5]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#F2C21A]/20 blur-3xl" />

      <div className="container mx-auto grid items-center gap-10 px-4 py-16 md:grid-cols-2">
        {/* Left: copy */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2DBCC5] bg-white/60 px-3 py-1 text-xs font-semibold text-[#0B4D3A] backdrop-blur dark:bg-neutral-900/60">
            <Trees className="h-4 w-4 text-[#2DBCC5]" />
            Community-owned rural escapes
          </div>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-[#0B4D3A] md:text-6xl">
            Slow travel in Bangladesh’s heartlands
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[#0B4D3A]/80">
            Live with hosts, learn craft, walk tea gardens, and cruise golden rivers — designed with the community, for
            the community.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/packages">
              <Button className="bg-[#2E7D32] hover:bg-[#256628] text-white">Explore Packages</Button>
            </Link>
            <Link href="/book">
              <Button
                variant="outline"
                className="border-[#2DBCC5] text-[#0B4D3A] hover:bg-[#2DBCC5]/10 bg-transparent"
              >
                Book a Tour
              </Button>
            </Link>
            <div className="ml-2 hidden items-center gap-1 md:flex text-[#2DBCC5]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#2DBCC5] text-[#2DBCC5]" />
              ))}
              <span className="ml-2 text-sm text-[#0B4D3A]/70">Trusted by conscious travelers</span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4 text-sm text-[#0B4D3A]/70">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-[#2E7D32]" />
              Low‑impact stays
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-[#2E7D32]" />
              Fair host revenue
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-[#2E7D32]" />
              Local craft & cuisine
            </div>
          </div>
        </div>

        {/* Right: stacked cards */}
        <div className="relative">
          <div className="relative mx-auto grid w-full max-w-md gap-5">
            <PictureCard
              src="/bangladesh-tea-garden-walk.png"
              alt="Tea garden"
              caption="Tea Garden Walk"
              style={{ transform: "rotate(-2deg)" }}
            />
            <PictureCard
              src="/river-cruise-village-boat.png"
              alt="River cruise"
              caption="Golden River Cruise"
              style={{ transform: "rotate(1.5deg)" }}
            />
            <PictureCard
              src="/artisan-weaving-workshop.png"
              alt="Weaving"
              caption="Artisan Weaving"
              style={{ transform: "rotate(-1deg)" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function PictureCard({
  src,
  alt,
  caption,
  style,
}: {
  src: string
  alt: string
  caption: string
  style?: React.CSSProperties
}) {
  return (
    <figure
      className="group relative overflow-hidden rounded-2xl border bg-white shadow-xl transition hover:shadow-2xl dark:bg-neutral-900"
      style={style}
    >
      <div className="relative h-56 w-full">
        <Image
          src={src || "/placeholder.svg?height=224&width=384&query=travel%20image"}
          alt={alt}
          fill
          sizes="50vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
        <div className="text-sm font-semibold">{caption}</div>
      </figcaption>
    </figure>
  )
}
