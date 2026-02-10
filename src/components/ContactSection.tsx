import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ContactSection = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="contatti" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 ${visible ? "fade-up" : "opacity-0"}`}>
          <p className="text-sm tracking-[0.25em] uppercase text-accent mb-4">Contatti</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-6">
            Dove Trovarci
          </h2>
          <div className="w-12 h-px bg-accent mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className={`bg-card border border-border rounded-lg p-8 lg:p-12 shadow-sm ${visible ? "fade-up" : "opacity-0"}`} style={{ animationDelay: "200ms" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent mt-1 flex-shrink-0">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p className="font-medium text-primary mb-1">Sede</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Via Vincenzo Foppa, 7<br />Milano (MI), Italia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent mt-1 flex-shrink-0">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <div>
                    <p className="font-medium text-primary mb-1">Telefono</p>
                    <a href="tel:+390236756717" className="text-muted-foreground text-sm hover:text-accent transition-colors">
                      +39 02 3675 6717
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent mt-1 flex-shrink-0">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                  </svg>
                  <div>
                    <p className="font-medium text-primary mb-1">Email</p>
                    <a href="mailto:segreteria@fb-associati.it" className="text-muted-foreground text-sm hover:text-accent transition-colors">
                      segreteria@fb-associati.it
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent mt-1 flex-shrink-0">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                  </svg>
                  <div>
                    <p className="font-medium text-primary mb-1">Orari</p>
                    <p className="text-muted-foreground text-sm">Da definire</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div className="bg-secondary rounded-lg p-6 border border-border mb-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Le richieste inviate all'indirizzo email dello studio vengono gestite dalla
                    segreteria, che provvede a sottoporle direttamente al Dott. Federico Bosco
                    per la presa in carico.
                  </p>
                </div>

                <a
                  href="https://www.google.com/maps/place/Federico+Bosco+-+Dottore+Commercialista/@45.4584693,9.158922,16z/data=!3m1!4b1!4m6!3m5!1s0x4786c3de2ab0fd69:0x1a38b3cf09ee22c9!8m2!3d45.4584694!4d9.1637929!16s%2Fg%2F11j54nlx_6?entry=ttu&g_ep=EgoyMDI2MDIwOC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-medium tracking-wide hover:bg-accent transition-colors duration-300"
                >
                  <span>Apri su Google Maps</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
