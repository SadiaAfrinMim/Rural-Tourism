import { Quote } from "lucide-react"
import Reveal from "./reveal"

const quotes = [
  {
    name: "Shaila",
    text: "The homestay felt like family. We cooked, learned weaving and watched fireflies over the fields.",
  },
  { name: "Araf", text: "Golden hour on the river was magical — calm water, birds everywhere, zero rush." },
  {
    name: "Nadia",
    text: "Every taka is transparent. You see how it supports hosts and local projects — travel that matters.",
  },
]

export default function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {quotes.map((q, i) => (
        <Reveal key={q.name} delay={i * 120}>
          <div className="h-full rounded-2xl border bg-white p-6 shadow-sm dark:bg-neutral-900">
            <Quote className="h-5 w-5 text-[#2DBCC5]" />
            <p className="mt-3 text-sm text-[#0B4D3A]/90 dark:text-neutral-200">{q.text}</p>
            <div className="mt-4 text-sm font-semibold text-[#0B4D3A]">— {q.name}</div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
