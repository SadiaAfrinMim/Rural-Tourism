"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import ThemeToggle from "@/components/theme-toggle"
import AuthDialog from "@/components/auth-dialog"
import AvatarMenu from "@/components/avatar-menu"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { usePathname } from "next/navigation"

const nav = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Packages", href: "/packages" },
  { name: "Book a Tour", href: "/book" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
]

function NavLink({ name, href }: { name: string; href: string }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link
      href={href}
      className={`relative text-sm transition-colors hover:text-[#2E7D32] ${active ? "text-[#2E7D32]" : ""}`}
    >
      {name}
      <span
        className={`absolute -bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded bg-[#2E7D32] transition-all ${
          active ? "w-6" : "group-hover:w-6"
        }`}
      />
    </Link>
  )
}

export default function Header() {
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[#F2F2E9]/80 backdrop-blur supports-[backdrop-filter]:bg-[#F2F2E9]/60 dark:bg-neutral-900/70">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Brand: logo only (no text) */}
        <Link href="/" className="group flex items-center gap-3">
          <Image src="/images/aeta-logo.png" alt="Rural Tourism emblem" width={36} height={36} />
          <span className="sr-only">Rural Tourism</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {nav.map((item) => (
            <NavLink key={item.name} {...item} />
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <>
              <Link href="/dashboard" className="text-sm hover:text-[#2E7D32]">
                Dashboard
              </Link>
              <AvatarMenu />
            </>
          ) : (
            <AuthDialog triggerLabel="Login / Register" />
          )}
          <Link href="/packages">
            <Button className="bg-[#F2C21A] text-[#0B4D3A] hover:bg-[#e0b116]">Book a Package</Button>
          </Link>
        </div>

        {/* Mobile */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#F2F2E9] dark:bg-neutral-900">
              <div className="mt-8 grid gap-4">
                {nav.map((item) => (
                  <Link key={item.name} href={item.href} className="py-1 text-base">
                    {item.name}
                  </Link>
                ))}
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  {user ? <AvatarMenu /> : <AuthDialog triggerLabel="Login / Register" />}
                </div>
                <Link href="/packages">
                  <Button className="w-full bg-[#F2C21A] text-[#0B4D3A] hover:bg-[#e0b116]">Book a Package</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
