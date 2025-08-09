import { Leaf, HeartHandshake, Trees } from "lucide-react"
import Reveal from "./reveal"

export default function Stats() {
  const items = [
    { icon: Trees, label: "Village stays", value: "120+" },
    { icon: HeartHandshake, label: "Families supported", value: "450+" },
    { icon: Leaf, label: "Avg. impact per trip", value: "৳2,100" },
  ]
  return (
    <section className="bg-white/60 py-10">
      <div className="container mx-auto grid gap-6 px-4 sm:grid-cols-3">
        {items.map((i) => (
          <Reveal key={i.label}>
            <div className="rounded-xl border bg-white p-6 text-center shadow-sm dark:bg-neutral-900">
              <i.icon className="mx-auto h-6 w-6 text-[#2DBCC5]" />
              <div className="mt-2 text-2xl font-bold text-[#0B4D3A]">{i.value}</div>
              <div className="text-sm text-muted-foreground">{i.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
