import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary py-16 lg:py-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <h3 className="font-display text-xl font-semibold text-primary-foreground mb-1">
            Federico Bosco
          </h3>
          <p className="text-sm tracking-[0.15em] uppercase text-primary-foreground/60 mb-8">
            Dottore Commercialista – Studio Associato
          </p>

          <div className="w-10 h-px bg-accent mx-auto mb-8" />

          <p className="text-primary-foreground/70 text-sm mb-2">
            Via Vincenzo Foppa, 7 – Milano (MI), Italia
          </p>

          <p className="text-sm mb-1">
            <a
              href="tel:+390236756717"
              className="text-primary-foreground/70 hover:text-accent transition-colors"
            >
              +39 02 3675 6717
            </a>
          </p>

          <p className="text-sm mb-8">
            <a
              href="mailto:segreteria@fb-associati.it"
              className="text-primary-foreground/70 hover:text-accent transition-colors"
            >
              segreteria@fb-associati.it
            </a>
          </p>

          <p className="text-xs text-primary-foreground/50 mb-6">
            P.IVA: DA INSERIRE
          </p>

          <div className="flex items-center justify-center gap-6 text-xs text-primary-foreground/50">
            <Link to="/privacy" className="hover:text-primary-foreground/80 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-primary-foreground/20">|</span>
            <Link to="/cookie" className="hover:text-primary-foreground/80 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
