"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection("hero")}
            className={`text-2xl font-serif font-semibold tracking-wide cursor-pointer text-black ${isScrolled ? "md:text-black" : "md:text-white"}`}
          >
            Atelier
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("productos")}
              className={`text-foreground/80 hover:text-foreground transition-colors cursor-pointer ${isScrolled ? "text-black" : "text-white"}`}
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("nosotros")}
              className={`text-foreground/80 hover:text-foreground transition-colors cursor-pointer ${isScrolled ? "text-black" : "text-white"}`}
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className={`text-foreground/80 hover:text-foreground transition-colors cursor-pointer ${isScrolled ? "text-black" : "text-white"}`}
            >
              Contacto
            </button>
            <Button
              onClick={() => scrollToSection("contacto")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 cursor-pointer"
            >
              Visitanos
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 space-y-4 border-t border-border">
            <button
              onClick={() => scrollToSection("productos")}
              className="block w-full text-left py-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("nosotros")}
              className="block w-full text-left py-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="block w-full text-left py-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              Contacto
            </button>
            <Button
              onClick={() => scrollToSection("contacto")}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
            >
              Visítanos
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
