import FeatureCards from "./feature-cards"
import Stats from "./stats"

export default function HomeUnique() {
  return (
    <>
      <Stats />
      <FeatureCards />
      <section className="container mx-auto px-4 py-12">
        <h2 className="mb-2 text-2xl md:text-3xl font-semibold">Collections</h2>
        <p className="mb-6 text-muted-foreground">Curated ways to experience rural Bangladesh.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CollectionCard
            title="Tea Country Retreat"
            img="/bangladesh-tea-garden-walk.png"
            desc="Misty mornings, emerald rows, and homestyle meals."
          />
          <CollectionCard
            title="Rivers & Backwaters"
            img="/river-cruise-village-boat.png"
            desc="Golden hour cruises and slow village life."
          />
          <CollectionCard
            title="Craft & Cuisine"
            img="/artisan-weaving-workshop.png"
            desc="Weaving, pottery, and seasonal kitchen stories."
          />
        </div>
      </section>
    </>
  )
}

function CollectionCard({ title, img, desc }: { title: string; img: string; desc: string }) {
  return (
    <div className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div
        className="h-40 w-full bg-center"
        style={{
          backgroundImage: `url('${img || "/diverse-objects-collection.png"}')`,
          backgroundSize: "cover",
        }}
      />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-[#0B4D3A]">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}
