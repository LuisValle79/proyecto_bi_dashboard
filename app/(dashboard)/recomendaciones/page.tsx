export default function RecomendacionesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Recomendaciones Estratégicas</h1>
        <p className="text-muted-foreground mt-2">
          Propuestas basadas en el análisis de datos para mejorar la seguridad ciudadana
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-3">Patrullaje Estratégico</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Incrementar patrullaje en calles poco iluminadas durante horarios nocturnos (18:00-24:00), especialmente los
            fines de semana.
          </p>
          <div className="text-xs text-primary">Prioridad: Alta</div>
        </div>
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-3">Mejora de Infraestructura</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Instalar sistemas de videovigilancia y mejorar la iluminación pública en mercados, paraderos y zonas
            identificadas como de alto riesgo.
          </p>
          <div className="text-xs text-primary">Prioridad: Alta</div>
        </div>
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-3">Fortalecimiento Institucional</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Implementar programas de acercamiento comunitario para mejorar la confianza ciudadana en las instituciones
            policiales.
          </p>
          <div className="text-xs text-chart-2">Prioridad: Media</div>
        </div>
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-3">Participación Ciudadana</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Crear aplicaciones móviles para denuncias rápidas y establecer brigadas vecinales de seguridad en
            coordinación con autoridades.
          </p>
          <div className="text-xs text-chart-2">Prioridad: Media</div>
        </div>
      </div>
    </div>
  )
}
