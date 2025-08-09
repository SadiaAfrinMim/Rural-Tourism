"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin } from "lucide-react"
import { read } from "@/lib/storage"
import { ensureSeed } from "@/lib/seed"
import type { Tour } from "@/lib/types"
import { useEffect, useState } from "react"

export default function PackagesGrid() {
  const [tours, setTours] = useState<Tour[]>([])

  useEffect(() => {
    ensureSeed()
    setTours(read<Tour[]>("tours", []))
  }, [])

  return (
    <section id="packages" className="bg-white/60 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold">Featured Packages</h2>
          <p className="text-muted-foreground mt-2">Curated rural experiences that respect culture and environment.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden border-[#0B4D3A]/10">
              <div className="relative h-44 w-full">
                <Image
                  src={tour.image || "/placeholder.svg?height=176&width=320&query=rural%20tourism%20package"}
                  alt={tour.title}
                  fill
                  sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
                <Badge className="absolute left-2 top-2 bg-[#F2C21A] text-[#0B4D3A]">
                  ৳ {tour.pricePerNight}/night
                </Badge>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="line-clamp-1 text-[#0B4D3A]">{tour.title}</CardTitle>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {tour.location}
                  <span className="ml-2 flex items-center gap-1 text-[#2DBCC5]">
                    <Star className="h-4 w-4 fill-[#2DBCC5] text-[#2DBCC5]" /> {tour.rating}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-2">
                  {tour.tags.map((t) => (
                    <Badge key={t} variant="outline" className="border-[#2DBCC5] text-[#0B4D3A]">
                      {t}
                    </Badge>
                  ))}
                </div>
                <Link href={`/packages/${tour.id}`} className="block">
                  <Button className="mt-4 w-full bg-[#2E7D32] hover:bg-[#256628] text-white">View details</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
