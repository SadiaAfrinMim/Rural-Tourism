"use client"

import { useEffect } from "react"
import PackagesGrid from "@/components/packages-grid"
import { ensureSeed } from "@/lib/seed"

export default function PackagesPage() {
  useEffect(() => {
    ensureSeed()
  }, [])
  return (
    <div className="min-h-screen bg-[#F2F2E9]">
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-semibold text-[#0B4D3A]">Book a Package</h1>
        <p className="mt-2 text-muted-foreground">
          Choose a rural experience and view details to book directly with our community hosts.
        </p>
        <div className="mt-8">
          <PackagesGrid />
        </div>
      </div>
    </div>
  )
}
