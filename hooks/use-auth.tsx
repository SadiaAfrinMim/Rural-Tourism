"use client"

import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { Role, User } from "@/lib/types"
import { read, write, remove } from "@/lib/storage"
import { ensureSeed } from "@/lib/seed"

type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  register: (data: { name: string; email: string; password: string; role: Role }) => Promise<{
    ok: boolean
    error?: string
  }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    ensureSeed()
    const session = read<User | null>("session", null)
    setUser(session)
  }, [])

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      async login(email, password) {
        const users = read<User[]>("users", [])
        const found = users.find((u) => u.email === email && u.password === password)
        if (!found) return { ok: false, error: "Invalid credentials" }
        write("session", found)
        setUser(found)
        return { ok: true }
      },
      async register(data) {
        const users = read<User[]>("users", [])
        if (users.some((u) => u.email === data.email)) return { ok: false, error: "Email already registered" }
        const newUser: User = { id: "u_" + crypto.randomUUID(), ...data }
        write("users", [...users, newUser])
        write("session", newUser)
        setUser(newUser)
        return { ok: true }
      },
      logout() {
        remove("session")
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
