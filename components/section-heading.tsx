export default function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "center",
}: {
  eyebrow: string
  title: string
  desc?: string
  align?: "left" | "center"
}) {
  return (
    <div className={`mb-8 ${align === "center" ? "text-center" : ""}`}>
      <div className="inline-flex items-center gap-2 rounded-full border border-[#2DBCC5] bg-white/60 px-3 py-1 text-xs font-semibold text-[#0B4D3A] dark:bg-neutral-900/60">
        {eyebrow}
      </div>
      <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-[#0B4D3A]">{title}</h2>
      {desc ? <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">{desc}</p> : null}
    </div>
  )
}
