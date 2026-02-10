import heroImage from "@/assets/hero.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Studio professionale di consulenza fiscale e contabile a Milano"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-32">
        <div className="max-w-4xl mx-auto text-center fade-up">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-primary-foreground leading-tight mb-4">
            Federico Bosco
          </h1>
          <p className="font-display text-xl md:text-2xl text-green-light italic mb-4">
            Dottore Commercialista
          </p>
          <p className="text-sm md:text-base tracking-[0.25em] uppercase text-primary-foreground/70 mb-12">
            Studio Associato di Consulenza Fiscale e Contabile
          </p>
        </div>

        {/* Mini-box informativi */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <div className="bg-card/90 backdrop-blur-sm rounded-lg shadow-md p-6 text-center fade-up" style={{ animationDelay: "100ms" }}>
            <p className="font-display text-lg font-semibold text-primary mb-1">Milano</p>
            <p className="text-sm text-muted-foreground">Via Vincenzo Foppa, 7</p>
          </div>
          <div className="bg-card/90 backdrop-blur-sm rounded-lg shadow-md p-6 text-center fade-up" style={{ animationDelay: "200ms" }}>
            <p className="font-display text-lg font-semibold text-primary mb-1">Telefono</p>
            <a href="tel:+390236756717" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              +39 02 3675 6717
            </a>
          </div>
          <div className="bg-card/90 backdrop-blur-sm rounded-lg shadow-md p-6 text-center fade-up" style={{ animationDelay: "300ms" }}>
            <p className="font-display text-lg font-semibold text-primary mb-1">Email</p>
            <a href="mailto:segreteria@fb-associati.it" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              segreteria@fb-associati.it
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
