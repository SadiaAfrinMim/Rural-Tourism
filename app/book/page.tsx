"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function BookPage() {
  const [sent, setSent] = useState(false)

  function submit(formData: FormData) {
    // Demo: pretend to send
    setTimeout(() => setSent(true), 600)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle className="text-[#0B4D3A]">Book a Tour</CardTitle>
        </CardHeader>
        <CardContent>
          {sent ? (
            <div className="rounded-lg border bg-green-50 p-4 text-green-800">
              Thanks! Our planner will reach out shortly.
            </div>
          ) : (
            <form action={submit} className="grid gap-4">
              <div className="grid gap-2 sm:grid-cols-2">
                <Input name="name" placeholder="Full name" required />
                <Input type="email" name="email" placeholder="Email address" required />
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <Input name="location" placeholder="Preferred region (e.g., Sreemangal)" />
                <Input type="date" name="start" />
                <Input type="date" name="end" />
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <Input type="number" name="guests" min={1} defaultValue={2} placeholder="Guests" />
                <Input name="budget" placeholder="Budget (৳)" />
                <Input name="phone" placeholder="Phone/WhatsApp" />
              </div>
              <Textarea name="notes" placeholder="Tell us what you’d love to experience…" />
              <Button className="bg-[#2E7D32] hover:bg-[#256628] text-white">Send request</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
