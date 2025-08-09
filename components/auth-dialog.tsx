"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function AuthDialog({ triggerLabel = "Login" }: { triggerLabel?: string }) {
  const { login, register } = useAuth()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onLogin(formData: FormData) {
    setLoading(true)
    setError(null)
    const res = await login(String(formData.get("email")), String(formData.get("password")))
    setLoading(false)
    if (!res.ok) setError(res.error || "Failed")
    else setOpen(false)
  }

  async function onRegister(formData: FormData) {
    setLoading(true)
    setError(null)
    const res = await register({
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      role: (String(formData.get("role")) || "traveler") as any,
    })
    setLoading(false)
    if (!res.ok) setError(res.error || "Failed")
    else setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#2E7D32] hover:bg-[#256628] text-white">{triggerLabel}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#0B4D3A]">Welcome to Otithi</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form action={onLogin} className="grid gap-3">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button disabled={loading} className="bg-[#2E7D32] hover:bg-[#256628] text-white">
                {loading ? "Please wait..." : "Login"}
              </Button>
              <p className="text-xs text-muted-foreground">
                Demo accounts: admin@demo.local/admin · host@demo.local/host · traveler@demo.local/traveler
              </p>
            </form>
          </TabsContent>
          <TabsContent value="register">
            <form action={onRegister} className="grid gap-3">
              <div className="grid gap-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email2">Email</Label>
                <Input id="email2" name="email" type="email" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password2">Password</Label>
                <Input id="password2" name="password" type="password" required />
              </div>
              <div className="grid gap-2">
                <Label>Role</Label>
                <RadioGroup name="role" defaultValue="traveler" className="grid grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem id="trav" value="traveler" />
                    <Label htmlFor="trav">Traveler</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem id="host" value="host" />
                    <Label htmlFor="host">Host</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem id="adm" value="admin" />
                    <Label htmlFor="adm">Admin</Label>
                  </div>
                </RadioGroup>
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button disabled={loading} className="bg-[#2E7D32] hover:bg-[#256628] text-white">
                {loading ? "Please wait..." : "Create account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
