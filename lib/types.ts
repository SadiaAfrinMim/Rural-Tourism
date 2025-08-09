export type Role = "traveler" | "host" | "admin"

export type User = {
  id: string
  name: string
  email: string
  password: string // demo only
  role: Role
}

export type Tour = {
  id: string
  title: string
  location: string
  pricePerNight: number
  rating: number
  image: string
  hostId: string
  tags: string[]
  available: boolean
}

export type Booking = {
  id: string
  userId: string
  tourId: string
  startDate: string
  endDate: string
  guests: number
  total: number
  createdAt: string
}

export type ItineraryItem = {
  id: string
  time: string
  activity: string
  note?: string
}

export type Itinerary = {
  id: string
  userId: string
  title: string
  items: ItineraryItem[]
  updatedAt: string
}
