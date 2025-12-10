import { Instagram, Facebook, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-3xl font-semibold mb-4">Atelier</h3>
            <p className="text-background/80 leading-relaxed text-pretty">
              Tu tienda de moda con alma. Cada prenda cuenta una historia, cada visita es una experiencia.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xl font-medium mb-4">Enlaces</h4>
            <ul className="space-y-2 text-background/80">
              <li>
                <a href="#productos" className="hover:text-background transition-colors">
                  Productos
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-background transition-colors">
                  Sobre nosotros
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-background transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-medium mb-4">Seguinos</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="mailto:info@atelier.com"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>&copy; {currentYear} Atelier. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
