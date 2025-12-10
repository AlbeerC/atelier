import { Sparkles, Heart, Ruler, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"

const benefits = [
  {
    icon: Sparkles,
    title: "Calidad Premium",
    description: "Seleccionamos cada prenda por su calidad excepcional y materiales superiores.",
  },
  {
    icon: Heart,
    title: "Atención Personalizada",
    description: "Te asesoramos individualmente para encontrar el look perfecto para vos.",
  },
  {
    icon: Ruler,
    title: "Talles Reales",
    description: "Variedad de talles pensados para todos los cuerpos, sin estereotipos.",
  },
  {
    icon: TrendingUp,
    title: "Novedades Semanales",
    description: "Renovamos constantemente nuestra colección con las últimas tendencias.",
  },
]

export function Benefits() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4 text-balance">
            Por qué elegirnos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Más que una tienda, somos tu aliado en el camino hacia tu mejor versión.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card
                key={index}
                className="p-8 text-center border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-card hover:-translate-y-1 items-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{benefit.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
