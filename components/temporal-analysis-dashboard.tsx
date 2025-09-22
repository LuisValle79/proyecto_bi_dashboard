'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const timeOfDayData = [
  { time: "Mañana (6-12)", incidents: 187, percentage: 15.0 },
  { time: "Tarde (12-18)", incidents: 374, percentage: 30.0 },
  { time: "Noche (18-24)", incidents: 498, percentage: 40.0 },
  { time: "Madrugada (0-6)", incidents: 188, percentage: 15.0 },
]

const dayOfWeekData = [
  { day: "Lunes", incidents: 145 },
  { day: "Martes", incidents: 132 },
  { day: "Miércoles", incidents: 156 },
  { day: "Jueves", incidents: 189 },
  { day: "Viernes", incidents: 234 },
  { day: "Sábado", incidents: 267 },
  { day: "Domingo", incidents: 124 },
]

const monthlyData = [
  { month: "Enero", incidents: 98 },
  { month: "Febrero", incidents: 87 },
  { month: "Marzo", incidents: 112 },
  { month: "Abril", incidents: 134 },
  { month: "Mayo", incidents: 156 },
  { month: "Junio", incidents: 189 },
  { month: "Julio", incidents: 167 },
  { month: "Agosto", incidents: 145 },
  { month: "Septiembre", incidents: 123 },
  { month: "Octubre", incidents: 134 },
  { month: "Noviembre", incidents: 156 },
  { month: "Diciembre", incidents: 178 },
]

const seasonalData = [
  { name: "Verano", value: 35, color: "#ef4444" },
  { name: "Otoño", value: 25, color: "#f97316" },
  { name: "Invierno", value: 20, color: "#3b82f6" },
  { name: "Primavera", value: 20, color: "#22c55e" },
]

const hourlyPattern = [
  { hour: "00", incidents: 12 },
  { hour: "02", incidents: 8 },
  { hour: "04", incidents: 5 },
  { hour: "06", incidents: 15 },
  { hour: "08", incidents: 25 },
  { hour: "10", incidents: 18 },
  { hour: "12", incidents: 32 },
  { hour: "14", incidents: 28 },
  { hour: "16", incidents: 35 },
  { hour: "18", incidents: 45 },
  { hour: "20", incidents: 52 },
  { hour: "22", incidents: 38 },
]

const timeOfDayColors = ["#ef4444", "#f97316", "#eab308", "#22c55e"]
const dayOfWeekColors = ["#3b82f6", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b", "#ef4444", "#6366f1"]
const monthlyColors = [
  "#1e40af",
  "#7c3aed",
  "#dc2626",
  "#059669",
  "#d97706",
  "#be185d",
  "#4338ca",
  "#7c2d12",
  "#166534",
  "#92400e",
  "#7e22ce",
  "#b91c1c",
]

export function TemporalAnalysisDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 p-6 rounded-lg border">
        <h1 className="text-3xl font-bold text-balance bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          Análisis Temporal
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Patrones temporales de incidencia delictiva: horarios, días y estaciones
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-chart-1">
          <CardHeader className="pb-2">
            <CardDescription>Hora Pico</CardDescription>
            <CardTitle className="text-xl text-chart-1">8:00 PM</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Mayor incidencia delictiva</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-2">
          <CardHeader className="pb-2">
            <CardDescription>Día Más Peligroso</CardDescription>
            <CardTitle className="text-xl text-chart-2">Sábado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">267 incidentes promedio</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-3">
          <CardHeader className="pb-2">
            <CardDescription>Mes Crítico</CardDescription>
            <CardTitle className="text-xl text-chart-3">Junio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">189 incidentes registrados</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-4">
          <CardHeader className="pb-2">
            <CardDescription>Estación de Riesgo</CardDescription>
            <CardTitle className="text-xl text-chart-4">Verano</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">35% de incidentes anuales</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time of Day */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-1"></div>
              Incidentes por Franja Horaria
            </CardTitle>
            <CardDescription>Distribución de delitos según momento del día</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timeOfDayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`${value} incidentes`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="incidents" radius={[4, 4, 0, 0]}>
                  {timeOfDayData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={timeOfDayColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Day of Week */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-2"></div>
              Incidentes por Día de la Semana
            </CardTitle>
            <CardDescription>Patrón semanal de actividad delictiva</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dayOfWeekData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`${value} incidentes`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="incidents" radius={[4, 4, 0, 0]}>
                  {dayOfWeekData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={dayOfWeekColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-3"></div>
              Tendencia Mensual
            </CardTitle>
            <CardDescription>Evolución de incidentes a lo largo del año</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData} margin={{ bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`${value} incidentes`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="incidents" radius={[4, 4, 0, 0]}>
                  {monthlyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={monthlyColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Seasonal Distribution */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-4"></div>
              Distribución Estacional
            </CardTitle>
            <CardDescription>Porcentaje de incidentes por estación del año</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={seasonalData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  stroke="hsl(var(--background))"
                  strokeWidth={2}
                >
                  {seasonalData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {seasonalData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span>
                    {item.name}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hourly Pattern */}
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-5"></div>
              Patrón Horario Detallado
            </CardTitle>
            <CardDescription>Incidentes por hora del día (cada 2 horas)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyPattern}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`${value} incidentes`, "Cantidad"]}
                  labelFormatter={(label) => `${label}:00 horas`}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="incidents"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  dot={{ fill: "#7c3aed", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: "#ec4899", stroke: "#ffffff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
