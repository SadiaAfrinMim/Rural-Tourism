"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { read, write } from "@/lib/storage"
import type { Booking, Tour, User } from "@/lib/types"
import ItineraryBuilder from "@/components/itinerary-builder"

export default function DashboardPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [tours, setTours] = useState<Tour[]>([])
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    setBookings(read<Booking[]>("bookings", []))
    setTours(read<Tour[]>("tours", []))
    setUsers(read<User[]>("users", []))
  }, [])

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-semibold">Please login to see your dashboard</h1>
      </div>
    )
  }

  return (
    <div className="container mx-auto grid gap-8 px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-semibold">Dashboard</h1>

      {/* Traveler view */}
      {user.role === "traveler" && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Your bookings</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {bookings.filter((b) => b.userId === user.id).length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No bookings yet. Explore tours and book your first trip!
                </p>
              )}
              {bookings
                .filter((b) => b.userId === user.id)
                .map((b) => {
                  const tour = tours.find((t) => t.id === b.tourId)
                  return (
                    <div key={b.id} className="rounded-md border p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-medium">{tour?.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {b.startDate} → {b.endDate} • Guests: {b.guests}
                          </div>
                        </div>
                        <Badge className="bg-[#F2C21A] text-[#0B4D3A]">৳ {b.total}</Badge>
                      </div>
                    </div>
                  )
                })}
            </CardContent>
          </Card>

          <ItineraryBuilder />
        </>
      )}

      {/* Host view */}
      {user.role === "host" && <HostManager tours={tours} userId={user.id} />}

      {/* Admin view */}
      {user.role === "admin" && <AdminPanel users={users} tours={tours} setTours={setTours} />}
    </div>
  )
}

function HostManager({ tours, userId }: { tours: Tour[]; userId: string }) {
  const myTours = tours.filter((t) => t.hostId === userId)
  const [title, setTitle] = useState("")
  const [location, setLocation] = useState("")
  const [price, setPrice] = useState(30)

  function addTour() {
    const next: Tour = {
      id: "t_" + crypto.randomUUID(),
      title,
      location,
      pricePerNight: price,
      rating: 5,
      image: "/new-host-tour.png",
      hostId: userId,
      tags: ["new"],
      available: true,
    }
    const all = read<Tour[]>("tours", [])
    write("tours", [next, ...all])
    location && setLocation("")
    title && setTitle("")
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Host tools</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="grid gap-2 sm:grid-cols-3">
            <Input placeholder="Tour title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            <Input
              type="number"
              placeholder="Price/night"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </div>
          <Button onClick={addTour} className="bg-[#2E7D32] hover:bg-[#256628] text-white">
            Add tour
          </Button>
          <div className="text-sm text-muted-foreground">Your tours: {myTours.length}</div>
        </CardContent>
      </Card>
    </>
  )
}

function AdminPanel({
  users,
  tours,
  setTours,
}: {
  users: User[]
  tours: Tour[]
  setTours: (t: Tour[]) => void
}) {
  function toggleAvailability(id: string) {
    const next = tours.map((t) => (t.id === id ? { ...t, available: !t.available } : t))
    write("tours", next)
    setTours(next)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Admin overview</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div>
            <div className="font-medium mb-2">Users</div>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {users.map((u) => (
                <li key={u.id}>
                  {u.name} — {u.email} <span className="text-[#2E7D32]">({u.role})</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-medium mb-2">Moderate tours</div>
            <ul className="space-y-2">
              {tours.map((t) => (
                <li key={t.id} className="flex items-center justify-between rounded-md border p-2">
                  <div>
                    <div className="font-medium">{t.title}</div>
                    <div className="text-xs text-muted-foreground">{t.location}</div>
                  </div>
                  <Button variant="outline" onClick={() => toggleAvailability(t.id)}>
                    {t.available ? "Disable" : "Enable"}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
