export default function GalleryPage() {
  const images = [
    "/bangladesh-tea-garden-walk.png",
    "/river-cruise-village-boat.png",
    "/artisan-weaving-workshop.png",
    "/village-homestay-courtyard.png",
    "/rural-bengal-paddy.png",
    "/traditional-cooking.png",
  ]
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold text-[#0B4D3A]">Gallery</h1>
      <div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]">
        {images.map((src, i) => (
          <img
            key={i}
            src={src || "/placeholder.svg"}
            alt={"Gallery image " + (i + 1)}
            className="mb-4 w-full break-inside-avoid rounded-xl border shadow-sm"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  )
}
