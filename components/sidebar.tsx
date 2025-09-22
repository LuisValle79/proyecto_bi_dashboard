"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { BarChart3, Users, MapPin, Clock, Shield, ChevronLeft, ChevronRight, Home, TrendingUp } from "lucide-react"

interface SidebarProps {
  activeSection: string
}

const navigationItems = [
  {
    id: "overview",
    label: "Resumen General",
    icon: Home,
    description: "Vista general del dashboard",
    href: "/resumen",
  },
  {
    id: "demographics",
    label: "Demografía",
    icon: Users,
    description: "Análisis demográfico de encuestados",
    href: "/demografia",
  },
  {
    id: "crime-patterns",
    label: "Patrones Delictivos",
    icon: BarChart3,
    description: "Tipos y frecuencia de delitos",
    href: "/patrones-delictivos",
  },
  {
    id: "temporal-analysis",
    label: "Análisis Temporal",
    icon: Clock,
    description: "Horarios y tendencias temporales",
    href: "/analisis-temporal",
  },
  {
    id: "location-analysis",
    label: "Análisis Geográfico",
    icon: MapPin,
    description: "Ubicaciones y zonas de riesgo",
    href: "/analisis-geografico",
  },
  {
    id: "security-perception",
    label: "Percepción de Seguridad",
    icon: Shield,
    description: "Confianza y percepción ciudadana",
    href: "/percepcion-seguridad",
  },
  {
    id: "recommendations",
    label: "Recomendaciones",
    icon: TrendingUp,
    description: "Propuestas de mejora",
    href: "/recomendaciones",
  },
]

export function Sidebar({ activeSection }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()

  return (
    <div
      className={cn(
        "relative flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!isCollapsed && (
          <div>
            <h2 className="text-lg font-semibold text-sidebar-foreground">BI Seguridad Cañete</h2>
            <p className="text-sm text-sidebar-foreground/70">Dashboard de Análisis</p>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-2 py-4">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id

            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 text-left",
                  isCollapsed ? "px-2" : "px-3",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
                onClick={() => router.push(item.href)}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {!isCollapsed && (
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{item.label}</div>
                    <div className="text-xs opacity-70 truncate">{item.description}</div>
                  </div>
                )}
              </Button>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="text-xs text-sidebar-foreground/60 text-center">
            Sistema de Inteligencia de Negocios
            <br />
            Municipalidad de Cañete
          </div>
        </div>
      )}
    </div>
  )
}
