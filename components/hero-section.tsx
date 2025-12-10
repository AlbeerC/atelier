"use client"

import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contacto")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <img src="/elegant-fashion-boutique-interior-with-natural-lig.jpg" alt="Tienda Atelier" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 text-balance leading-tight tracking-tight">
          Descubrí la moda
          <br />
          <span className="font-semibold italic">que te define</span>
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto text-pretty">
          Prendas únicas seleccionadas con cuidado. Atención personalizada. Tu estilo, nuestra pasión.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg shadow-xl"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Visitanos
          </Button>
          <Button
            onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })}
            size="lg"
            variant="outline"
            className="border-2 border-white hover:bg-white hover:text-foreground rounded-full px-8 py-6 text-lg backdrop-blur-sm"
          >
            Ver colección
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-2 animate-bounce">
          <div className="w-1.5 h-1.5 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  )
}
