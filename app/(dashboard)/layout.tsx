"use client"

import type React from "react"
import { Sidebar } from "@/components/sidebar"
import { usePathname } from "next/navigation"

const routeToSection: Record<string, string> = {
  "/resumen": "overview",
  "/demografia": "demographics",
  "/patrones-delictivos": "crime-patterns",
  "/analisis-temporal": "temporal-analysis",
  "/analisis-geografico": "location-analysis",
  "/percepcion-seguridad": "security-perception",
  "/recomendaciones": "recommendations",
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const activeSection = routeToSection[pathname] || "overview"

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeSection={activeSection} />
      <main className="flex-1 overflow-auto">
        <div className="p-6">{children}</div>
      </main>
    </div>
  )
}
