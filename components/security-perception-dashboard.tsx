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
  RadialBarChart,
  RadialBar,
} from "recharts"

const safetyPerceptionData = [
  { level: "Muy seguro", count: 62, percentage: 5.0 },
  { level: "Algo seguro", count: 187, percentage: 15.0 },
  { level: "Poco seguro", count: 623, percentage: 50.0 },
  { level: "Nada seguro", count: 375, percentage: 30.0 },
]

const policeEffectivenessData = [
  { rating: "Muy bien", count: 37, percentage: 3.0 },
  { rating: "Bien", count: 125, percentage: 10.0 },
  { rating: "Regular", count: 374, percentage: 30.0 },
  { rating: "Mal", count: 498, percentage: 40.0 },
  { rating: "Muy mal", count: 213, percentage: 17.0 },
]

const improvementSuggestionsData = [
  { suggestion: "Más patrullaje", votes: 456, percentage: 36.6 },
  { suggestion: "Cámaras de vigilancia", votes: 389, percentage: 31.2 },
  { suggestion: "Mejor iluminación", votes: 312, percentage: 25.0 },
  { suggestion: "Control transporte", votes: 187, percentage: 15.0 },
  { suggestion: "Programas prevención", votes: 124, percentage: 10.0 },
]

const trustLevelData = [
  { name: "Alta confianza", value: 8, color: "#22c55e" },
  { name: "Confianza moderada", value: 34, color: "#84cc16" },
  { name: "Poca confianza", value: 45, color: "#f59e0b" },
  { name: "Sin confianza", value: 13, color: "#ef4444" },
]

const communityInitiativesData = [
  { initiative: "Coordinación vecinal", support: 423, percentage: 33.9 },
  { initiative: "Brigadas de seguridad", support: 356, percentage: 28.5 },
  { initiative: "Apps de denuncia", support: 289, percentage: 23.2 },
  { initiative: "Charlas preventivas", support: 234, percentage: 18.8 },
  { initiative: "Otras iniciativas", support: 145, percentage: 11.6 },
]

const riskPerceptionData = [
  { name: "Muy alto", value: 25, fill: "#dc2626" },
  { name: "Alto", value: 35, fill: "#f97316" },
  { name: "Moderado", value: 30, fill: "#eab308" },
  { name: "Bajo", value: 10, fill: "#22c55e" },
]

const safetyColors = ["#22c55e", "#84cc16", "#f59e0b", "#ef4444"]
const policeColors = ["#10b981", "#22c55e", "#f59e0b", "#f97316", "#ef4444"]
const improvementColors = ["#3b82f6", "#8b5cf6", "#f59e0b", "#10b981", "#ec4899"]
const communityColors = ["#6366f1", "#8b5cf6", "#ec4899", "#f97316", "#22c55e"]

export function SecurityPerceptionDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 p-6 rounded-lg border">
        <h1 className="text-3xl font-bold text-balance bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
          Percepción de Seguridad
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Análisis de la percepción ciudadana sobre seguridad y confianza institucional
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-chart-1">
          <CardHeader className="pb-2">
            <CardDescription>Se Sienten Seguros</CardDescription>
            <CardTitle className="text-2xl text-chart-1">20%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Muy seguro + Algo seguro</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-2">
          <CardHeader className="pb-2">
            <CardDescription>Confianza en Policía</CardDescription>
            <CardTitle className="text-2xl text-chart-2">13%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Calificación buena/muy buena</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-3">
          <CardHeader className="pb-2">
            <CardDescription>Apoyan Patrullaje</CardDescription>
            <CardTitle className="text-2xl text-chart-3">37%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Principal mejora sugerida</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-chart-4">
          <CardHeader className="pb-2">
            <CardDescription>Riesgo Percibido</CardDescription>
            <CardTitle className="text-2xl text-chart-4">Alto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">60% percibe riesgo alto/muy alto</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Safety Perception */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-1"></div>
              Percepción de Seguridad Nocturna
            </CardTitle>
            <CardDescription>¿Qué tan seguro se siente caminando de noche?</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={safetyPerceptionData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" />
                <YAxis dataKey="level" type="category" width={80} />
                <Tooltip
                  formatter={(value) => [`${value} personas`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {safetyPerceptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={safetyColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Police Effectiveness */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-2"></div>
              Efectividad Policial
            </CardTitle>
            <CardDescription>Evaluación del desempeño de la presencia policial</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={policeEffectivenessData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="rating" />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`${value} personas`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {policeEffectivenessData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={policeColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Trust Level */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-3"></div>
              Nivel de Confianza Institucional
            </CardTitle>
            <CardDescription>Confianza en autoridades y sistema de seguridad</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trustLevelData}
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
                  {trustLevelData.map((entry, index) => (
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
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {trustLevelData.map((item, index) => (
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

        {/* Risk Perception Gauge */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-4"></div>
              Percepción de Riesgo
            </CardTitle>
            <CardDescription>Nivel de riesgo percibido en el distrito</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="80%" data={riskPerceptionData}>
                <RadialBar dataKey="value" cornerRadius={10}>
                  {riskPerceptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </RadialBar>
                <Tooltip
                  formatter={(value) => [`${value}%`, "Porcentaje"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {riskPerceptionData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }}></div>
                  <span>
                    {item.name}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Improvement Suggestions */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-5"></div>
              Propuestas de Mejora
            </CardTitle>
            <CardDescription>Medidas sugeridas por los ciudadanos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={improvementSuggestionsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" />
                <YAxis dataKey="suggestion" type="category" width={120} />
                <Tooltip
                  formatter={(value) => [`${value} votos`, "Cantidad"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="votes" radius={[0, 4, 4, 0]}>
                  {improvementSuggestionsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={improvementColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Community Initiatives */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-1"></div>
              Iniciativas Comunitarias
            </CardTitle>
            <CardDescription>Apoyo a programas de seguridad ciudadana</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={communityInitiativesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="initiative" />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`${value} personas`, "Apoyo"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="support" radius={[4, 4, 0, 0]}>
                  {communityInitiativesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={communityColors[index]} />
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
