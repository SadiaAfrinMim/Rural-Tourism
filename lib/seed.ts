"use client"

import type { Tour, User } from "./types"
import { read, write } from "./storage"

export function ensureSeed() {
  const seeded = read<boolean>("seeded", false)
  if (seeded) return

  const users: User[] = [
    { id: "u_admin", name: "Admin", email: "admin@demo.local", password: "admin", role: "admin" },
    { id: "u_host", name: "Rafiq (Host)", email: "host@demo.local", password: "host", role: "host" },
    { id: "u_trav", name: "Traveler", email: "traveler@demo.local", password: "traveler", role: "traveler" },
  ]
  write("users", users)

  const tours: Tour[] = [
    {
      id: "t1",
      title: "Village Homestay by the River",
      location: "Sunamganj",
      pricePerNight: 38,
      rating: 4.7,
      image: "/village-homestay-courtyard.png",
      hostId: "u_host",
      tags: ["homestay", "river", "food"],
      available: true,
    },
    {
      id: "t2",
      title: "Tea Garden Walk & Farm Lunch",
      location: "Sreemangal",
      pricePerNight: 44,
      rating: 4.9,
      image: "/bangladesh-tea-garden-walk.png",
      hostId: "u_host",
      tags: ["nature", "walk", "tea"],
      available: true,
    },
    {
      id: "t3",
      title: "Golden Hour River Cruise",
      location: "Barisal",
      pricePerNight: 29,
      rating: 4.6,
      image: "/river-cruise-village-boat.png",
      hostId: "u_host",
      tags: ["boat", "sunset"],
      available: false,
    },
    {
      id: "t4",
      title: "Artisan Weaving Workshop",
      location: "Tangail",
      pricePerNight: 24,
      rating: 4.5,
      image: "/artisan-weaving-workshop.png",
      hostId: "u_host",
      tags: ["craft", "workshop"],
      available: true,
    },
  ]
  write("tours", tours)

  write("bookings", [])
  write("wishlist", [])
  write("itineraries", [])
  write("seeded", true)
}
