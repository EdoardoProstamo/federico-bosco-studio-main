import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Reviews = () => {
  const { ref, visible } = useScrollAnimation();

  const stars = Array.from({ length: 5 });

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <div ref={ref} className={`max-w-2xl mx-auto text-center ${visible ? "fade-up" : "opacity-0"}`}>
          <p className="text-sm tracking-[0.25em] uppercase text-accent mb-4">Recensioni</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-6">
            Valutazioni dei Clienti
          </h2>
          <div className="w-12 h-px bg-accent mx-auto mb-10" />

          <p className="text-muted-foreground text-lg mb-8">
            La soddisfazione dei nostri clienti è il miglior riconoscimento del nostro impegno professionale.
          </p>

          {/* Stars */}
          <div className="flex items-center justify-center gap-1 mb-4">
            {stars.map((_, i) => (
              <svg key={i} width="28" height="28" viewBox="0 0 24 24" fill="hsl(45, 90%, 50%)" stroke="none">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
            ))}
          </div>

          <p className="font-display text-2xl font-semibold text-primary mb-6">
            Valutazione media: 5 su 5
          </p>

          <p className="text-muted-foreground text-sm mb-10">
            Le recensioni verificate dei nostri clienti confermano la qualità e l'affidabilità del nostro studio.
          </p>

          <a
            href="https://www.google.com/search?sca_esv=3ef4ee282b12278c&sxsrf=ANbL-n7y5yNfxxzMhlmdbZqAp2lSGGR4VQ:1770753154137&q=federico+bosco+commercialista+recensioni&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOZIScd7AEfMWAWaTpWDUDmDffOmFfejt0yqxNVSMW-vqyKQOuMiz89XFZ_PDZWa3wsIinTg%3D&uds=ALYpb_mreo8tBWh2fc76uYcDhVhGTZw63SlIp4AZO9Gw_sILX4RLvol6-LGn28Dsn__KvN_afjthv938jxRkTq-3uYYTdYrXZ0YkryCiIrH1jdFqJxo8cLiCXOmaM9o9JwO3XRqyM-GmLSbxCghKscdP9-VYapnEZQ&sa=X&ved=2ahUKEwjA0PLF2c-SAxWJgv0HHU-HN-sQ3PALegQILxAF&biw=1528&bih=732&dpr=1.25"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg text-sm font-medium tracking-wide hover:bg-accent transition-colors duration-300"
          >
            Consulta le recensioni su Google
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
