"use client"

import { Card } from "@/components/ui/card"

const products = [
  {
    id: 1,
    name: "Colección Primavera",
    image: "/elegant-spring-dress-on-mannequin.jpg",
    category: "Vestidos",
  },
  {
    id: 2,
    name: "Esenciales",
    image: "/minimalist-casual-outfit-folded.jpg",
    category: "Casual",
  },
  {
    id: 3,
    name: "Línea Premium",
    image: "/luxury-blazer-on-hanger.jpg",
    category: "Formal",
  },
  {
    id: 4,
    name: "Accesorios",
    image: "/elegant-accessories-and-jewelry-display.jpg",
    category: "Complementos",
  },
  {
    id: 5,
    name: "Calzado",
    image: "/elegant-leather-shoes-on-display.jpg",
    category: "Zapatos",
  },
  {
    id: 6,
    name: "Nueva Temporada",
    image: "/modern-fashion-collection-on-rack.jpg",
    category: "Novedades",
  },
]

export function ProductGallery() {
  return (
    <section id="productos" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-4 text-balance">
            Nuestra colección
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cada pieza cuenta una historia. Descubre prendas que reflejan tu personalidad única.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 cursor-default bg-card"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-xs uppercase tracking-widest text-white/80 mb-1">{product.category}</p>
                  <h3 className="font-serif text-2xl text-white font-medium">{product.name}</h3>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
