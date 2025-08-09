import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold text-[#0B4D3A]">Frequently Asked Questions</h1>
      <Accordion type="single" collapsible className="mt-6 w-full">
        <AccordionItem value="1">
          <AccordionTrigger>How are hosts selected?</AccordionTrigger>
          <AccordionContent>
            We work with communities to identify households that can host respectfully and safely while benefiting
            fairly from tourism.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger>What is included in a homestay?</AccordionTrigger>
          <AccordionContent>
            Typically a private or family room, home-cooked meals, guided village walks, and cultural activities — it
            varies by package.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="3">
          <AccordionTrigger>Do you support responsible travel?</AccordionTrigger>
          <AccordionContent>
            Yes. We design low-impact stays, cap group sizes, and reinvest in community priorities and conservation.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
