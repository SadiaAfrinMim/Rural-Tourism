const NS = "rt_"

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  return safeParse<T>(localStorage.getItem(NS + key), fallback)
}

export function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return
  localStorage.setItem(NS + key, JSON.stringify(value))
}

export function remove(key: string) {
  if (typeof window === "undefined") return
  localStorage.removeItem(NS + key)
}
