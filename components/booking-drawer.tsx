"use client"

import { useState } from "react"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Tour, Booking } from "@/lib/types"
import { read, write } from "@/lib/storage"
import { useAuth } from "@/hooks/use-auth"

export default function BookingDrawer({ tour, disabled = false }: { tour: Tour; disabled?: boolean }) {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [start, setStart] = useState("")
  const [end, setEnd] = useState("")
  const [guests, setGuests] = useState(2)

  function nights(): number {
    const s = start ? new Date(start) : null
    const e = end ? new Date(end) : null
    if (!s || !e) return 0
    const diff = Math.max(0, e.getTime() - s.getTime())
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  function total(): number {
    return nights() * tour.pricePerNight * Math.max(1, guests)
  }

  function addBooking() {
    if (!user) return
    const bookings = read<Booking[]>("bookings", [])
    const b: Booking = {
      id: "b_" + crypto.randomUUID(),
      userId: user.id,
      tourId: tour.id,
      startDate: start,
      endDate: end,
      guests,
      total: total(),
      createdAt: new Date().toISOString(),
    }
    write("bookings", [b, ...bookings])
    setOpen(false)
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button disabled={disabled} className="bg-[#2E7D32] hover:bg-[#256628] text-white">
          Book now
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Book: {tour.title}</DrawerTitle>
        </DrawerHeader>
        <div className="grid gap-3 px-4">
          <label className="text-sm">Start date</label>
          <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
          <label className="text-sm">End date</label>
          <Input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
          <label className="text-sm">Guests</label>
          <Input type="number" min={1} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
          <div className="mt-2 text-sm text-muted-foreground">
            Nights: {nights()} • Total: ৳ {total() || 0}
          </div>
        </div>
        <DrawerFooter>
          <Button
            onClick={addBooking}
            disabled={!user || nights() === 0}
            className="bg-[#F2C21A] text-[#0B4D3A] hover:bg-[#e0b116]"
          >
            Confirm booking
          </Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
