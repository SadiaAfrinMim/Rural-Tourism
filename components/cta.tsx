import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function CTA() {
  return (
    <section id="about" className="relative overflow-hidden py-16">
      <div className="absolute inset-0 -z-10 opacity-10">
        <Image
          src="/images/aeta-logo.png"
          alt="Background emblem watermark"
          fill
          sizes="100vw"
          style={{ objectFit: "contain" }}
        />
      </div>
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-xl border bg-white/80 p-8 text-center shadow">
          <h3 className="text-2xl md:text-3xl font-semibold text-[#0B4D3A]">Travel that empowers communities</h3>
          <p className="mt-3 text-[#0B4D3A]/80">
            Every tour invests back into local livelihoods. Join us for meaningful journeys in harmony with nature.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button className="bg-[#F2C21A] text-[#0B4D3A] hover:bg-[#e0b116]">Plan your trip</Button>
            <Button variant="outline" className="border-[#2DBCC5] text-[#0B4D3A] hover:bg-[#2DBCC5]/10 bg-transparent">
              Contact us
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
