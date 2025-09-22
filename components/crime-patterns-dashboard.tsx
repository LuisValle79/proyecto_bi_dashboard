'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const crimeFrequencyData = [
  { frequency: "Nunca", count: 312, percentage: 25.0 },
  { frequency: "1 a 2 veces", count: 498, percentage: 39.9 },
  { frequency: "3 a 5 veces", count: 312, percentage: 25.0 },
  { frequency: "Más de 5 veces", count: 125, percentage: 10.1 },
]

const crimeTypeData = [
  { name: "Robo de celulares", value: 35, color: "#ef4444" },
  { name: "Robo en viviendas", value: 25, color: "#f97316" },
  { name: "Asalto con violencia", value: 20, color: "#dc2626" },
  { name: "Robo de motos/bicicletas", value: 12, color: "#3b82f6" },
  { name: "Robo de autos", value: 8, color: "#8b5cf6" },
]

const locationData = [
  { location: "Calles poco iluminadas", incidents: 456, percentage: 36.6 },
  { location: "Transporte público", incidents: 312, percentage: 25.0 },
  { location: "Mercados o ferias", incidents: 249, percentage: 20.0 },
  { location: "Plazas o parques", incidents: 156, percentage: 12.5 },
  { location: "Cercanías a colegios", incidents: 74, percentage: 5.9 },
]

const reportingData = [
  { category: "Sí denunció", value: 28, color: "#22c55e" },
  { category: "No denunció", value: 72, color: "#ef4444" },
]

const reasonsNotReporting = [
  { reason: "No confiaba en la policía", count: 267, percentage: 29.7 },
  { reason: "Pensé que no resolverían", count: 234, percentage: 26.0 },
  { reason: "No tenía pruebas", count: 189, percentage: 21.0 },
  { reason: "Fue un robo menor", count: 144, percentage: 16.0 },
  { reason: "Otro motivo", count: 66, percentage: 7.3 },
]

const frequencyColors = ["#22c55e", "#f59e0b", "#f97316", "#ef4444"]
const locationColors = ["#dc2626", "#f97316", "#eab308", "#3b82f6", "#22c55e"]
const reasonsColors = ["#ef4444", "#f97316", "#eab308", "#3b82f6", "#8b5cf6"]

export function CrimePatternsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 p-6 rounded-lg border">
        <h1 className="text-3xl font-bold text-balance bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
          Patrones Delictivos
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Análisis de tipos, frecuencia y características de los delitos reportados
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-destructive">
          <CardHeader className="pb-2">
            <CardDescription>Víctimas de Delitos</CardDescription>
            <CardTitle className="text-2xl text-destructive">935</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">75% de los encuestados</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-1">
          <CardHeader className="pb-2">
            <CardDescription>Delito Más Común</CardDescription>
            <CardTitle className="text-xl text-chart-1">Robo Celular</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">35% de los casos</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-2">
          <CardHeader className="pb-2">
            <CardDescription>Tasa de Denuncia</CardDescription>
            <CardTitle className="text-2xl text-chart-2">28%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">De los delitos reportados</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-5">
          <CardHeader className="pb-2">
            <CardDescription>Zona Más Peligrosa</CardDescription>
            <CardTitle className="text-sm text-chart-5">Calles Oscuras</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">37% de los incidentes</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crime Frequency */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-3"></div>
              Frecuencia de Victimización
            </CardTitle>
            <CardDescription>Número de veces que han sido víctimas en el último año</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={crimeFrequencyData} margin={{ bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="frequency" angle={-45} textAnchor="end" height={80} />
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
                  {crimeFrequencyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={frequencyColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Crime Types */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-1"></div>
              Tipos de Delitos
            </CardTitle>
            <CardDescription>Distribución porcentual por tipo de delito</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={crimeTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  stroke="hsl(var(--background))"
                  strokeWidth={2}
                >
                  {crimeTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`, "Porcentaje"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {crimeTypeData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Crime Locations */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              Lugares de Mayor Incidencia
            </CardTitle>
            <CardDescription>Ubicaciones donde ocurren más delitos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={locationData} layout="horizontal" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" />
                <YAxis dataKey="location" type="category" width={140} />
                <Tooltip
                  formatter={(value, name) => [`${value} incidentes`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="incidents" radius={[0, 4, 4, 0]}>
                  {locationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={locationColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Reporting Rate */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-2"></div>
              Tasa de Denuncia
            </CardTitle>
            <CardDescription>Porcentaje de delitos denunciados vs no denunciados</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={reportingData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, value }) => `${category}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  stroke="hsl(var(--background))"
                  strokeWidth={2}
                >
                  {reportingData.map((entry, index) => (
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
          </CardContent>
        </Card>

        {/* Reasons for Not Reporting */}
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-5"></div>
              Razones para No Denunciar
            </CardTitle>
            <CardDescription>Motivos por los cuales las víctimas no reportan los delitos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reasonsNotReporting} margin={{ bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="reason" angle={-45} textAnchor="end" height={100} />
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
                  {reasonsNotReporting.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={reasonsColors[index]} />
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
