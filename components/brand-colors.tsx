type Swatch = {
  name: string
  hex: string
  role: string
}

const PALETTE: Swatch[] = [
  { name: "Forest", hex: "#0B4D3A", role: "Primary text / accents" },
  { name: "Leaf", hex: "#2E7D32", role: "Primary brand / buttons" },
  { name: "Laurel Gold", hex: "#F2C21A", role: "CTA emphasis / ribbons" },
  { name: "Teal", hex: "#2DBCC5", role: "Highlights / stars" },
  { name: "Cream", hex: "#F2F2E9", role: "Background" },
]

export default function BrandColors() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {PALETTE.map((s) => (
        <figure key={s.name} className="rounded-lg border bg-white p-3">
          <div className="aspect-[4/3] w-full rounded-md" style={{ backgroundColor: s.hex }} />
          <figcaption className="mt-3">
            <div className="font-medium">{s.name}</div>
            <div className="text-sm text-muted-foreground">{s.hex}</div>
            <div className="text-xs text-muted-foreground">{s.role}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
