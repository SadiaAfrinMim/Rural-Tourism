import type React from "react"
import type { Metadata } from "next"
import { AuthProvider } from "@/hooks/use-auth"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/site-header"
import Footer from "@/components/site-footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "Rural Tourism",
  description: "Community-based rural tourism experiences",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>
            {/* Global navbar on top for all routes */}
            <Header />
            <main className="min-h-[60vh]">{children}</main>
            {/* Global footer on all routes */}
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
