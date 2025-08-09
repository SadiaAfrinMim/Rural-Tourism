"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2, ArrowDown, ArrowUp, Download } from "lucide-react"
import type { Itinerary, ItineraryItem } from "@/lib/types"
import { read, write } from "@/lib/storage"
import { useAuth } from "@/hooks/use-auth"

function emptyItem(): ItineraryItem {
  return { id: "it_" + crypto.randomUUID(), time: "", activity: "", note: "" }
}

export default function ItineraryBuilder() {
  const { user } = useAuth()
  const [title, setTitle] = useState("My Village Day")
  const [items, setItems] = useState<ItineraryItem[]>([emptyItem(), emptyItem()])

  useEffect(() => {
    // Load the last itinerary if exists
    const all = read<Itinerary[]>("itineraries", [])
    if (user) {
      const my = all.find((i) => i.userId === user.id)
      if (my) {
        setTitle(my.title)
        setItems(my.items)
      }
    }
  }, [user])

  function save() {
    if (!user) return
    const all = read<Itinerary[]>("itineraries", [])
    const me = all.filter((i) => i.userId !== user.id)
    const next: Itinerary = {
      id: "plan_" + crypto.randomUUID(),
      userId: user.id,
      title,
      items,
      updatedAt: new Date().toISOString(),
    }
    write("itineraries", [next, ...me])
  }

  function add() {
    setItems((prev) => [...prev, emptyItem()])
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  function move(id: string, dir: "up" | "down") {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === id)
      if (idx < 0) return prev
      const copy = [...prev]
      const swap = dir === "up" ? idx - 1 : idx + 1
      if (swap < 0 || swap >= copy.length) return prev
      ;[copy[idx], copy[swap]] = [copy[swap], copy[idx]]
      return copy
    })
  }

  function exportText() {
    const lines = [
      `Itinerary: ${title}`,
      ...items.map((i) => `- ${i.time} ${i.activity}${i.note ? " — " + i.note : ""}`),
    ]
    const blob = new Blob([lines.join("\n")], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "itinerary.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="border-[#0B4D3A]/10">
      <CardHeader>
        <CardTitle className="text-[#0B4D3A]">Itinerary Builder</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <label className="text-sm">Title</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="grid gap-3">
          {items.map((it, i) => (
            <div
              key={it.id}
              className="grid grid-cols-1 gap-2 rounded-lg border bg-white/50 p-3 sm:grid-cols-[120px_1fr_100px_auto]"
            >
              <Input
                placeholder="08:30"
                value={it.time}
                onChange={(e) =>
                  setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, time: e.target.value } : x)))
                }
              />
              <Input
                placeholder="Activity"
                value={it.activity}
                onChange={(e) =>
                  setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, activity: e.target.value } : x)))
                }
              />
              <Textarea
                placeholder="Note"
                className="sm:col-span-1"
                value={it.note || ""}
                onChange={(e) =>
                  setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, note: e.target.value } : x)))
                }
              />
              <div className="flex items-center gap-1 sm:flex-col">
                <Button variant="outline" size="icon" onClick={() => move(it.id, "up")} aria-label="Move up">
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => move(it.id, "down")} aria-label="Move down">
                  <ArrowDown className="h-4 w-4" />
                </Button>
                <Button variant="destructive" size="icon" onClick={() => remove(it.id)} aria-label="Remove">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={add} className="bg-[#2DBCC5] hover:bg-[#26a4ab] text-white">
            <Plus className="mr-2 h-4 w-4" /> Add step
          </Button>
          <Button onClick={save} className="bg-[#2E7D32] hover:bg-[#256628] text-white">
            Save
          </Button>
          <Button onClick={exportText} variant="outline" className="border-[#F2C21A] bg-transparent">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
