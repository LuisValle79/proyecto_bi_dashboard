'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const ageData = [
  { range: "15-20 años", count: 156, percentage: 12.5 },
  { range: "21-30 años", count: 374, percentage: 30.0 },
  { range: "31-40 años", count: 312, percentage: 25.0 },
  { range: "41-50 años", count: 249, percentage: 20.0 },
  { range: "Más de 50", count: 156, percentage: 12.5 },
]

const genderData = [
  { name: "Masculino", value: 52 },
  { name: "Femenino", value: 45 },
  { name: "Prefiero no decirlo", value: 3 },
]

const districtData = [
  { district: "San Vicente", residents: 425, percentage: 34.1 },
  { district: "Imperial", residents: 312, percentage: 25.0 },
  { district: "Nuevo Imperial", residents: 218, percentage: 17.5 },
  { district: "Mala", residents: 187, percentage: 15.0 },
  { district: "Asia", residents: 105, percentage: 8.4 },
]

const residenceTimeData = [
  { time: "Menos de 1 año", count: 87, percentage: 7.0 },
  { time: "1 a 5 años", count: 249, percentage: 20.0 },
  { time: "6 a 10 años", count: 312, percentage: 25.0 },
  { time: "Más de 10 años", count: 599, percentage: 48.0 },
]

const ageColors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#22c55e"]
const genderColors = ["#3b82f6", "#ec4899", "#8b5cf6"]
const districtColors = ["#ef4444", "#f97316", "#eab308", "#3b82f6", "#22c55e"]
const residenceColors = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444"]

export function DemographicsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-950/20 dark:to-blue-950/20 p-6 rounded-lg border">
        <h1 className="text-3xl font-bold text-balance bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
          Análisis Demográfico
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Características demográficas de los participantes en la encuesta de seguridad
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-chart-1">
          <CardHeader className="pb-2">
            <CardDescription>Total Encuestados</CardDescription>
            <CardTitle className="text-2xl text-chart-1">1,247</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Respuestas válidas recolectadas</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-2">
          <CardHeader className="pb-2">
            <CardDescription>Edad Promedio</CardDescription>
            <CardTitle className="text-2xl text-chart-2">34.2</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Años de edad promedio</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-3">
          <CardHeader className="pb-2">
            <CardDescription>Residencia Promedio</CardDescription>
            <CardTitle className="text-2xl text-chart-3">12.8</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Años viviendo en el distrito</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-4">
          <CardHeader className="pb-2">
            <CardDescription>Distritos Cubiertos</CardDescription>
            <CardTitle className="text-2xl text-chart-4">5</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Principales distritos de Cañete</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Age Distribution */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-1"></div>
              Distribución por Edad
            </CardTitle>
            <CardDescription>Rangos etarios de los encuestados</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ageData} layout="horizontal" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" />
                <YAxis dataKey="range" type="category" width={100} />
                <Tooltip
                  formatter={(value, name) => [`${value} personas`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {ageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={ageColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gender Distribution */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-2"></div>
              Distribución por Género
            </CardTitle>
            <CardDescription>Identificación de género de los participantes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={genderData}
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
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={genderColors[index]} />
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
            <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {genderData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: genderColors[index] }}></div>
                  <span>
                    {item.name}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* District Distribution */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-3"></div>
              Participación por Distrito
            </CardTitle>
            <CardDescription>Número de encuestados por distrito</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={districtData} margin={{ bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="district" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [`${value} personas`, "Residentes"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="residents" radius={[4, 4, 0, 0]}>
                  {districtData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={districtColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Residence Time */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-4"></div>
              Tiempo de Residencia
            </CardTitle>
            <CardDescription>Años viviendo en el distrito actual</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={residenceTimeData} margin={{ bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [`${value} personas`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {residenceTimeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={residenceColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
