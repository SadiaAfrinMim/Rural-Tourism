"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, MapPin, Star } from "lucide-react"
import type { Tour } from "@/lib/types"
import { read, write } from "@/lib/storage"
import BookingDrawer from "./booking-drawer"
import { useAuth } from "@/hooks/use-auth"
import { useEffect, useState } from "react"

export default function TourCard({ tour }: { tour: Tour }) {
  const { user } = useAuth()
  const [wish, setWish] = useState<string[]>([])

  useEffect(() => {
    setWish(read<string[]>("wishlist", []))
  }, [])

  function toggleWishlist() {
    const list = read<string[]>("wishlist", [])
    const exists = list.includes(tour.id)
    const next = exists ? list.filter((id) => id !== tour.id) : [...list, tour.id]
    write("wishlist", next)
    setWish(next)
  }

  const isWished = wish.includes(tour.id)

  return (
    <Card className="overflow-hidden border-[#0B4D3A]/10">
      <div className="relative h-44 w-full">
        <Image
          src={tour.image || "/placeholder.svg?height=176&width=320&query=tour%20image"}
          alt={tour.title}
          fill
          sizes="(min-width:1024px) 25vw, 50vw"
          style={{ objectFit: "cover" }}
        />
        <Badge className="absolute left-2 top-2 bg-[#F2C21A] text-[#0B4D3A]">৳ {tour.pricePerNight}/night</Badge>
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-[#0B4D3A]">{tour.title}</h3>
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {tour.location}
              <span className="ml-2 flex items-center gap-1 text-[#2DBCC5]">
                <Star className="h-4 w-4 fill-[#2DBCC5] text-[#2DBCC5]" /> {tour.rating}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle wishlist"
            onClick={toggleWishlist}
            className={isWished ? "text-[#2E7D32]" : "text-muted-foreground"}
          >
            <Heart className={`h-5 w-5 ${isWished ? "fill-[#2E7D32] text-[#2E7D32]" : ""}`} />
          </Button>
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
        <div className="mt-4 flex items-center gap-2">
          <BookingDrawer tour={tour} disabled={!tour.available || !user} />
          {!tour.available && <span className="text-xs text-red-600">Not available</span>}
          {!user && <span className="text-xs text-muted-foreground">Login to book</span>}
        </div>
      </CardContent>
    </Card>
  )
}
