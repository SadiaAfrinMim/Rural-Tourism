
import Image from "next/image"
import { Leaf, Users, Star, MapPin, Sunrise } from "lucide-react"
import { Button } from "@/components/ui/button"
  
  export default function AboutPage() {
  return (
    <div className="">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <Image
          src="/images/about-hero.jpg" // Replace with your rural Bangladesh landscape image
          alt="Rural Bangladesh landscape"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0B4D3A]/70 flex items-center">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">Our Story</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
              Connecting travelers with the heart and soul of rural Bangladesh
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 ">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-sm font-medium text-[#F2C21A] bg-[#F2C21A]/10 rounded-full mb-3">
              Our Philosophy
            </span>
            <h2 className="text-3xl font-bold text-[#0B4D3A]">More Than Tourism</h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-8 rounded-xl  border border-[#2E7D32]/20">
              <div className="w-12 h-12 flex items-center justify-center   rounded-lg mb-4">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-[#0B4D3A] mb-2">Nature First</h3>
              <p className="">
                Sustainable practices that protect Bangladesh's pristine landscapes and wildlife habitats.
              </p>
            </div>
            
            <div className="p-8 rounded-xl  border border-[#2E7D32]/20">
              <div className="w-12 h-12 flex items-center justify-center bg-[#2E7D32]  rounded-lg mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold  mb-2">Community Led</h3>
              <p className="">
                80% of revenue goes directly to local families and conservation projects.
              </p>
            </div>
            
            <div className="p-8 rounded-xl  border border-[#2E7D32]/20">
              <div className="w-12 h-12 flex items-center justify-center  text-white rounded-lg mb-4">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold  mb-2">Authentic Experiences</h3>
              <p >
                Immersive activities designed by villagers to share their daily lives and traditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-[#0B4D3A] text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/2">
              <Image
                src="/images/about-impact.jpg" // Replace with image of happy villagers
                alt="Community impact"
                width={600}
                height={400}
                className="rounded-xl shadow-lg"
              />
            </div>
            <div className="md:w-1/2">
              <span className="inline-block px-3 py-1 text-sm font-medium text-[#F2C21A] bg-[#F2C21A]/10 rounded-full mb-3">
                Our Impact
              </span>
              <h2 className="text-3xl font-bold mb-4">Transforming Rural Lives</h2>
              <p className="mb-6 text-white/90">
                Since 2020, Otithi has created sustainable livelihoods for over 200 families across 12 villages, 
                while preserving cultural heritage and protecting natural resources.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#2E7D32]/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-[#F2C21A]">12+</div>
                  <div className="text-sm">Villages Empowered</div>
                </div>
                <div className="bg-[#2E7D32]/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-[#F2C21A]">200+</div>
                  <div className="text-sm">Families Supported</div>
                </div>
                <div className="bg-[#2E7D32]/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-[#F2C21A]">5,000+</div>
                  <div className="text-sm">Trees Planted</div>
                </div>
                <div className="bg-[#2E7D32]/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-[#F2C21A]">98%</div>
                  <div className="text-sm">Guest Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#F2C21A]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#0B4D3A] mb-4">Ready for an Authentic Journey?</h2>
          <p className="max-w-2xl mx-auto text-[#0B4D3A]/90 mb-8">
            Join us in creating meaningful connections and lasting positive impact.
          </p>
          <Button className="bg-[#0B4D3A] text-white hover:bg-[#2E7D32] px-8 py-4 text-lg">
            Explore Our Experiences
          </Button>
        </div>
      </section>
    </div>
  )
}
 