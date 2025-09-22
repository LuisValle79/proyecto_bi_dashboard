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
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

const overviewStats = [
  {
    title: "Total Encuestados",
    value: "1,247",
    description: "Respuestas recolectadas",
    trend: "+12% vs mes anterior",
  },
  {
    title: "Incidentes Reportados",
    value: "3,892",
    description: "En el último año",
    trend: "-8% vs año anterior",
  },
  {
    title: "Zonas de Alto Riesgo",
    value: "15",
    description: "Identificadas",
    trend: "3 nuevas zonas",
  },
  {
    title: "Nivel de Confianza",
    value: "42%",
    description: "En autoridades locales",
    trend: "+5% vs trimestre anterior",
  },
]

const districtData = [
  { name: "San Vicente", incidents: 1250, population: 45000 },
  { name: "Imperial", incidents: 980, population: 38000 },
  { name: "Nuevo Imperial", incidents: 750, population: 28000 },
  { name: "Mala", incidents: 620, population: 25000 },
  { name: "Asia", incidents: 292, population: 12000 },
]

const crimeTypeData = [
  { name: "Robo de celulares", value: 35, color: "hsl(var(--chart-1))" },
  { name: "Robo en viviendas", value: 25, color: "hsl(var(--chart-2))" },
  { name: "Asalto con violencia", value: 20, color: "hsl(var(--chart-3))" },
  { name: "Robo de vehículos", value: 12, color: "hsl(var(--chart-4))" },
  { name: "Otros", value: 8, color: "hsl(var(--chart-5))" },
]

const monthlyTrend = [
  { month: "Ene", incidents: 320 },
  { month: "Feb", incidents: 285 },
  { month: "Mar", incidents: 340 },
  { month: "Abr", incidents: 310 },
  { month: "May", incidents: 295 },
  { month: "Jun", incidents: 275 },
]

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-balance">Resumen General - Seguridad en Cañete</h1>
        <p className="text-muted-foreground mt-2">
          Vista consolidada de los principales indicadores de seguridad ciudadana
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.title}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
              <div className="text-xs text-primary font-medium mt-1">{stat.trend}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incidents by District */}
        <Card>
          <CardHeader>
            <CardTitle>Incidentes por Distrito</CardTitle>
            <CardDescription>Número de incidentes reportados por distrito</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="incidents" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Crime Types Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución de Tipos de Delitos</CardTitle>
            <CardDescription>Porcentaje por tipo de delito reportado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={crimeTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {crimeTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tendencia Mensual de Incidentes</CardTitle>
            <CardDescription>Evolución de incidentes en los últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="incidents"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
