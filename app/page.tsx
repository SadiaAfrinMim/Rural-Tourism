import HeroSlider from "@/components/hero-slider"
import SectionHeading from "@/components/section-heading"
import MosaicCollections from "@/components/mosaic-collections"
import Stats from "@/components/stats"
import PackagesGrid from "@/components/packages-grid"
import ExperiencesSlider from "@/components/experiences-slider"
import ItineraryTeaser from "@/components/itinerary-teaser"
import BlogPreview from "@/components/blog-preview"
import Testimonials from "@/components/testimonials"
import CTA from "@/components/cta"

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F2F2E9] text-[#0B4D3A] dark:bg-neutral-950 dark:text-neutral-100">
      {/* 1) Hero Slider */}
      <HeroSlider />

      {/* 2) Impact highlights */}
      <Stats />

      {/* 3) Curated Collections Mosaic */}
      <section className="container mx-auto px-4 py-12">
        <SectionHeading
          eyebrow="Collections"
          title="Curated ways to experience the heartlands"
          desc="Pick a theme and we’ll craft an itinerary with our hosts."
        />
        <MosaicCollections />
      </section>

      {/* 4) Featured Packages */}
      <section className="bg-white/60 py-12">
        <div className="container mx-auto px-4">
          <SectionHeading
            eyebrow="Featured"
            title="Editor’s picks"
            desc="Our most-loved homestays and day trips this season."
          />
          <PackagesGrid />
        </div>
      </section>

      {/* 5) Experiences Slider */}
      <section className="container mx-auto px-4 py-12">
        <SectionHeading eyebrow="Experiences" title="What you’ll do" />
        <ExperiencesSlider />
      </section>

      {/* 6) Itinerary Teaser */}
      <section className="container mx-auto px-4 py-12">
        <SectionHeading eyebrow="Planner" title="Design your perfect day" />
        <ItineraryTeaser />
      </section>

      {/* 7) Blog Preview */}
      <section className="container mx-auto px-4 py-12">
        <SectionHeading eyebrow="Journal" title="Stories from rural Bangladesh" />
        <BlogPreview />
      </section>

      {/* 8) Testimonials + CTA */}
      <section className="bg-white/60 py-12">
        <div className="container mx-auto px-4">
          <SectionHeading eyebrow="Voices" title="What travelers say" />
          <Testimonials />
        </div>
      </section>

      <CTA />
    </div>
  )
}
