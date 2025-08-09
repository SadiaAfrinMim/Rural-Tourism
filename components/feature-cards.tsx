import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Heart, Map, Users } from "lucide-react"

const FEATURES = [
  {
    icon: Heart,
    title: "Wishlist",
    desc: "Save your favorite stays and activities for later.",
  },
  {
    icon: Calendar,
    title: "Availability & Booking",
    desc: "Simple date selection and instant pricing.",
  },
  {
    icon: Users,
    title: "Role-based Experience",
    desc: "Traveler, Host, and Admin views tailored to needs.",
  },
  {
    icon: Map,
    title: "Itinerary Builder",
    desc: "Plan the perfect day with exportable steps.",
  },
]

export default function FeatureCards() {
  return (
    <section className="bg-white/60 py-10">
      <div className="container mx-auto grid gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <Card key={f.title} className="border-[#0B4D3A]/10">
            <CardContent className="p-6">
              <f.icon className="h-6 w-6 text-[#2DBCC5]" />
              <h3 className="mt-3 text-lg font-semibold text-[#0B4D3A]">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
