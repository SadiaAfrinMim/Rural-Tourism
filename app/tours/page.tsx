"use client"

import { useEffect, useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TourCard from "@/components/tour-card"
import { read } from "@/lib/storage"
import type { Tour } from "@/lib/types"
import { ensureSeed } from "@/lib/seed"

export default function ToursPage() {
  const [q, setQ] = useState("")
  const [tab, setTab] = useState("all")
  const [tours, setTours] = useState<Tour[]>([])

  useEffect(() => {
    ensureSeed()
    setTours(read<Tour[]>("tours", []))
  }, [])

  const filtered = useMemo(() => {
    const list = tours.filter(
      (t) =>
        t.title.toLowerCase().includes(q.toLowerCase()) ||
        t.location.toLowerCase().includes(q.toLowerCase()) ||
        t.tags.some((tag) => tag.includes(q.toLowerCase())),
    )
    if (tab === "available") return list.filter((t) => t.available)
    if (tab === "workshops") return list.filter((t) => t.tags.includes("workshop") || t.tags.includes("craft"))
    return list
  }, [q, tours, tab])

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl md:text-3xl font-semibold">Find your rural escape</h1>
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full sm:w-72"
          placeholder="Search by title, location or tag"
        />
      </div>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="workshops">Workshops</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6" />
        <TabsContent value="available" className="mt-6" />
        <TabsContent value="workshops" className="mt-6" />
      </Tabs>
      <div className="mt-2 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((t) => (
          <TourCard key={t.id} tour={t} />
        ))}
      </div>
    </div>
  )
}
