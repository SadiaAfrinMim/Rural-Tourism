"use client"

import Image from "next/image"
import { notFound, useParams } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, MapPin, Heart } from "lucide-react"
import { read, write } from "@/lib/storage"
import type { Tour } from "@/lib/types"
import { useEffect, useMemo, useState } from "react"
import Breadcrumbs from "@/components/breadcrumbs"
import BookingDrawer from "@/components/booking-drawer"
import { useAuth } from "@/hooks/use-auth"
import useEmblaCarousel from "embla-carousel-react"

function useTour(id: string | undefined) {
  const [tours, setTours] = useState<Tour[] | null>(null)
  useEffect(() => {
    setTours(read<Tour[]>("tours", []))
  }, [])
  const tour = useMemo(() => tours?.find((t) => t.id === id), [tours, id])
  return tour
}

export default function PackageDetailsPage() {
  const params = useParams()
  const id = Array.isArray(params?.id) ? params?.id[0] : (params?.id as string | undefined)
  const tour = useTour(id)
  const { user } = useAuth()
  const [wish, setWish] = useState<string[]>([])
  const [emblaRef] = useEmblaCarousel({ loop: true })

  useEffect(() => {
    setWish(read<string[]>("wishlist", []))
  }, [])

  if (tour === undefined) {
    // still loading localStorage on client; render nothing until loaded
    return null
  }
  if (!tour) {
    notFound()
  }

  const isWished = wish.includes(tour!.id)
  function toggleWishlist() {
    const list = read<string[]>("wishlist", [])
    const exists = list.includes(tour!.id)
    const next = exists ? list.filter((x) => x !== tour!.id) : [...list, tour!.id]
    write("wishlist", next)
    setWish(next)
  }

  const gallery = [tour!.image, "/bangladesh-tea-garden-walk.png", "/river-cruise-village-boat.png"].filter(Boolean)

  return (
    <div className="min-h-screen bg-[#F2F2E9]">
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs />
      </div>

      {/* Hero banner */}
      <section className="relative overflow-hidden">
        <div className="relative h-[44vh] min-h-[320px] w-full">
          <Image
            src={tour!.image || "/placeholder.svg?height=360&width=1440&query=package%20banner"}
            alt={tour!.title}
            fill
            sizes="100vw"
            priority
            style={{ objectFit: "cover" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="container mx-auto px-4 py-6 text-white">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold md:text-4xl">{tour!.title}</h1>
                  <div className="mt-2 flex items-center gap-3 text-sm opacity-95">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {tour!.location}
                    </span>
                    <span className="flex items-center gap-1 text-[#2DBCC5]">
                      <Star className="h-4 w-4 fill-[#2DBCC5] text-[#2DBCC5]" /> {tour!.rating}
                    </span>
                    <Badge className="bg-[#F2C21A] text-[#0B4D3A]">৳ {tour!.pricePerNight}/night</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className={isWished ? "text-[#2E7D32]" : "text-white"}
                    onClick={toggleWishlist}
                    aria-label="Toggle wishlist"
                  >
                    <Heart className={`h-5 w-5 ${isWished ? "fill-[#2E7D32] text-[#2E7D32]" : ""}`} />
                  </Button>
                  <BookingDrawer tour={tour!} disabled={!tour!.available || !user} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto grid gap-8 px-4 py-10 lg:grid-cols-3">
        {/* Left: details */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-[#0B4D3A]">About this stay</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Stay with a local family and savor seasonal meals from their courtyard kitchen. Guided village walks, tea
            garden visits and a sunset boat ride can be added to your itinerary.
          </p>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-[#0B4D3A]">What’s included</h3>
            <ul className="mt-2 grid list-disc gap-2 pl-5 text-sm text-muted-foreground sm:grid-cols-2">
              <li>Private room in host home</li>
              <li>Breakfast and dinner</li>
              <li>Guided village walk</li>
              <li>Craft demo with local artisan</li>
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-[#0B4D3A]">Gallery</h3>
            <div className="embla mt-3">
              <div className="embla__viewport" ref={emblaRef}>
                <div className="embla__container flex gap-4">
                  {gallery.map((img, i) => (
                    <div
                      key={i}
                      className="embla__slide relative min-w-0 flex-[0_0_80%] sm:flex-[0_0_48%] lg:flex-[0_0_32%]"
                    >
                      <div className="relative h-44 w-full overflow-hidden rounded-xl">
                        <Image
                          src={img || "/placeholder.svg"}
                          alt={"Gallery " + (i + 1)}
                          fill
                          sizes="(min-width:1024px) 32vw, 80vw"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: sticky card */}
        <aside className="lg:sticky lg:top-24">
          <Card className="border-[#0B4D3A]/10">
            <CardContent className="p-5">
              <div className="text-sm text-muted-foreground">From</div>
              <div className="text-2xl font-bold text-[#0B4D3A]">৳ {tour!.pricePerNight} / night</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {tour!.tags.map((t) => (
                  <Badge key={t} variant="outline" className="border-[#2DBCC5] text-[#0B4D3A]">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="mt-5 space-y-2">
                <BookingDrawer tour={tour!} disabled={!tour!.available || !user} />
                {!user && <div className="text-xs text-muted-foreground">Login to book</div>}
                {!tour!.available && <div className="text-xs text-red-600">Currently not available</div>}
              </div>
            </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  )
}
