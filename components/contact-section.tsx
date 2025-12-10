"use client"

import { MapPin, Clock, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const schedule = [
  { day: "Lunes a Viernes", hours: "09:00 - 20:00" },
  { day: "Sábados", hours: "09:00 - 14:00" },
]

export function ContactSection() {

  const handleLocationClick = () => {
    window.open("https://maps.google.com/?q=Av.+Santa+Fe+1234,+Buenos+Aires", "_blank")
  }

  return (
    <section id="contacto" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-4 text-balance">
            Visitanos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Estamos en el corazón de la ciudad, esperándote con las mejores propuestas de moda.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <Card className="overflow-hidden border-0 shadow-lg">
            <div className="relative aspect-[4/3] lg:aspect-square bg-muted">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3190.8560891933407!2d-60.32575002443804!3d-36.89379087222064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959445c63a1e5425%3A0x7665ce016d9d6b60!2sPlaza%20Coronel%20Olavarr%C3%ADa!5e0!3m2!1ses-419!2sar!4v1765375502234!5m2!1ses-419!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </Card>

          {/* Contact Info */}
          <div className="space-y-4">
            <Card className="p-8 border-0 shadow-lg bg-card">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-foreground mb-2">Ubicación</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Rivadavia 2700
                    <br />
                    Olavarría, Buenos Aires
                  </p>
                  <Button variant="outline" onClick={handleLocationClick} className="rounded-full bg-transparent">
                    Ver en Google Maps
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-0 shadow-lg bg-card">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-medium text-foreground mb-4">Horarios</h3>
                  <div className="space-y-3">
                    {schedule.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-muted-foreground">{item.day}</span>
                        <span className="font-medium text-foreground">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-0 shadow-lg bg-accent/5">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-2">
                  <MessageCircle className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-foreground">¿Tenés alguna consulta?</h3>
                <p className="text-muted-foreground text-pretty">
                  Escribinos por WhatsApp y te respondemos al instante
                </p>
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Contactar por WhatsApp
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
