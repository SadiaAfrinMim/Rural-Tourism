export default function GalleryMarquee() {
  const imgs = [
    "/bangladesh-tea-garden-walk.png",
    "/river-cruise-village-boat.png",
    "/artisan-weaving-workshop.png",
    "/village-homestay-courtyard.png",
  ]
  return (
    <div className="relative overflow-hidden">
      <div className="flex animate-marquee gap-4">
        {[...imgs, ...imgs].map((src, i) => (
          <img
            key={i}
            src={src || "/placeholder.svg"}
            alt={"Gallery " + (i + 1)}
            className="h-40 w-auto rounded-xl border object-cover shadow-sm"
            loading="lazy"
          />
        ))}
      </div>
      <style>{`
        .animate-marquee {
          animation: marquee 28s linear infinite;
          width: max-content;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
