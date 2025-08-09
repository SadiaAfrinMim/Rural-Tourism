"use client"

import type React from "react"

import Link from "next/link"
import { useAuth } from "@/hooks/use-auth"

export default function GuardedLink({
  role,
  href,
  children,
}: {
  role: "traveler" | "host" | "admin"
  href: string
  children: React.ReactNode
}) {
  const { user } = useAuth()
  if (!user || user.role !== role) return null
  return <Link href={href}>{children}</Link>
}
