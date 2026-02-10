import ctaImage from "@/assets/cta.jpg";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={ctaImage}
          alt="Consulenza professionale"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/80" />
      </div>
      <div className="relative z-10 container mx-auto px-6 lg:px-8">
        <div ref={ref} className={`max-w-2xl mx-auto text-center ${visible ? "fade-up" : "opacity-0"}`}>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-6">
            Hai bisogno di una consulenza?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-10 leading-relaxed">
            Contattaci per un primo colloquio conoscitivo. Il nostro studio è a disposizione per valutare le Vostre esigenze.
          </p>
          <Link
            to="/contatti"
            className="inline-flex items-center gap-2 bg-card text-primary px-8 py-3 rounded-lg text-sm font-semibold tracking-wide hover:bg-card/90 transition-colors duration-300 shadow-lg"
          >
            Contattaci
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
