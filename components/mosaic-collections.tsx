import Image from "next/image"
import Reveal from "./reveal"

const items = [
  { title: "Tea Country Retreat", img: "/bangladesh-tea-garden-walk.png", colSpan: "lg:col-span-2", rowSpan: "" },
  { title: "Rivers & Backwaters", img: "/river-cruise-village-boat.png", colSpan: "", rowSpan: "lg:row-span-2" },
  { title: "Craft & Cuisine", img: "/artisan-weaving-workshop.png", colSpan: "", rowSpan: "" },
  { title: "Paddy Fields", img: "/rural-bengal-paddy.png", colSpan: "", rowSpan: "" },
]

export default function MosaicCollections() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((c, i) => (
        <Reveal key={c.title} delay={i * 100} className={`${c.colSpan} ${c.rowSpan}`}>
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl border bg-white shadow-sm">
            <Image
              src={c.img || "/placeholder.svg"}
              alt={c.title}
              fill
              sizes="(min-width:1024px) 25vw, 50vw"
              style={{ objectFit: "cover" }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
              <div className="font-semibold">{c.title}</div>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}
