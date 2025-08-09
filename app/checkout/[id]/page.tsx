"use client"

import { useEffect, useMemo, useState } from "react"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { read } from "@/lib/storage"
import type { Tour } from "@/lib/types"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"

function useTour(id?: string) {
  const [tours, setTours] = useState<Tour[]>([])
  useEffect(() => {
    setTours(read<Tour[]>("tours", []))
  }, [])
  return useMemo(() => tours.find((t) => t.id === id), [tours, id])
}

export default function CheckoutPage() {
  const { toast } = useToast()
  const router = useRouter()
  const { user } = useAuth()
  const params = useParams()
  const id = Array.isArray(params?.id) ? params?.id[0] : (params?.id as string | undefined)
  const sp = useSearchParams()
  const start = sp.get("start") || ""
  const end = sp.get("end") || ""
  const guests = Number(sp.get("guests") || "2")

  const tour = useTour(id)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [addr, setAddr] = useState("")

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
    }
  }, [user])

  if (!tour) {
    return (
      <div className="container mx-auto px-4 py-16">
        <p className="text-muted-foreground">Package not found.</p>
      </div>
    )
  }

  function nights(): number {
    if (!start || !end) return 0
    const diff = new Date(end).getTime() - new Date(start).getTime()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }
  const total = nights() * tour.pricePerNight * Math.max(1, guests)

  async function proceedToPayment() {
    // Attempt to initialize SSLCommerz via our API stub.
    const tranId = "rt_" + crypto.randomUUID()
    const resp = await fetch("/api/sslcz/init", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: total || tour.pricePerNight,
        tranId,
        successUrl: `${location.origin}/dashboard?success=${tranId}`,
        failUrl: `${location.origin}/checkout/${tour.id}?status=failed`,
        cancelUrl: `${location.origin}/checkout/${tour.id}?status=cancel`,
        customer: { name, email, phone, address: addr },
        meta: { start, end, guests, tourId: tour.id },
      }),
    })

    const data = await resp.json().catch(() => ({}))
    if (resp.ok && data?.url) {
      location.href = data.url as string
      return
    }

    // Fallback: sandbox not configured yet
    toast({
      title: "Payment sandbox not configured",
      description:
        "Proceeding with a simulated checkout. Add SSLCZ_STORE_ID and SSLCZ_STORE_PASSWD to enable real payments.",
    })
    router.push("/dashboard")
  }

  return (
    <div className="container mx-auto grid gap-8 px-4 py-10 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="border-[#0B4D3A]/10">
          <CardHeader>
            <CardTitle className="text-[#0B4D3A]">Traveler information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-sm">Full name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="text-sm">Phone</label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+8801XXXXXXXXX" />
              </div>
              <div>
                <label className="text-sm">Address</label>
                <Input value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="Address (optional)" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <aside className="lg:sticky lg:top-24">
        <Card className="border-[#0B4D3A]/10">
          <CardContent className="p-5">
            <div className="text-sm text-muted-foreground">Package</div>
            <div className="mt-1 font-semibold text-[#0B4D3A]">{tour.title}</div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <Badge variant="outline" className="border-[#2DBCC5] text-[#0B4D3A]">
                {tour.location}
              </Badge>
              <Badge className="bg-[#F2C21A] text-[#0B4D3A]">৳ {tour.pricePerNight}/night</Badge>
            </div>
            <div className="mt-4 grid gap-1 text-sm text-muted-foreground">
              <div>Start: {start || "—"}</div>
              <div>End: {end || "—"}</div>
              <div>Guests: {guests || 1}</div>
              <div>Nights: {nights()}</div>
            </div>
            <div className="mt-4 border-t pt-3 text-lg font-bold text-[#0B4D3A]">Total: ৳ {total || 0}</div>
            <Button
              onClick={proceedToPayment}
              disabled={!user || nights() === 0 || !name || !email || !phone}
              className="mt-4 w-full bg-[#2E7D32] hover:bg-[#256628] text-white"
            >
              Proceed to Payment (SSLCommerz)
            </Button>
            {!user && <div className="mt-2 text-xs text-muted-foreground">Login to continue.</div>}
          </CardContent>
        </Card>
      </aside>
    </div>
  )
}
