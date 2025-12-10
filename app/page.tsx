import { HeroSection } from "@/components/hero-section"
import { ProductGallery } from "@/components/product-gallery"
import { Benefits } from "@/components/benefits"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ProductGallery />
      <Benefits />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
