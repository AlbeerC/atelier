export function AboutSection() {
  return (
    <section id="nosotros" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/cozy-fashion-boutique-interior-with-warm-lighting.jpg"
                alt="Interior de la tienda"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-accent font-medium uppercase tracking-widest text-sm mb-3">Sobre nosotros</p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6 text-balance leading-tight">
                Pasión por la moda,
                <br />
                <span className="font-medium italic">compromiso con vos</span>
              </h2>
            </div>

            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p className="text-pretty">
                Hace más de 10 años abrimos las puertas de Atelier con un sueño: crear un espacio donde cada persona
                pueda encontrar prendas que realmente reflejen su esencia.
              </p>
              <p className="text-pretty">
                Creemos que la moda es más que ropa, es una forma de expresión personal. Por eso, cada pieza en nuestra
                tienda es cuidadosamente seleccionada pensando en calidad, estilo y versatilidad.
              </p>
              <p className="text-pretty">
                Nuestro equipo está siempre dispuesto a ayudarte a encontrar ese look perfecto, sin presiones, con
                honestidad y profesionalismo. Vení a conocernos, te esperamos con el mejor café y una sonrisa.
              </p>
            </div>

            <div className="pt-6">
              <div className="inline-block">
                <p className="font-serif text-2xl text-foreground mb-1">María Rodríguez</p>
                <p className="text-muted-foreground">Fundadora & Directora Creativa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
