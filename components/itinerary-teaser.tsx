import { Button } from "@/components/ui/button"
import Reveal from "./reveal"
import Link from "next/link"

export default function ItineraryTeaser() {
  return (
    <Reveal>
      <div className="rounded-2xl border bg-gradient-to-r from-[#eaf9f8] to-white p-6 dark:from-neutral-900 dark:to-neutral-950">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-[#0B4D3A]">Build your perfect day</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Drag, reorder and export — plan slow mornings, village walks and sunset cruises.
            </p>
          </div>
          <div className="flex items-center gap-3 md:justify-end">
            <Link href="/dashboard">
              <Button className="bg-[#2E7D32] hover:bg-[#256628] text-white">Open Itinerary Builder</Button>
            </Link>
            <Link href="/tours">
              <Button variant="outline" className="border-[#2DBCC5] hover:bg-[#2DBCC5]/10 bg-transparent">
                Explore tours
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}
