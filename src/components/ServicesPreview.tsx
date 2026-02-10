import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import servizio1 from "@/assets/servizio1.jpg";
import servizio2 from "@/assets/servizio2.jpg";
import servizio3 from "@/assets/servizio3.jpg";
import servizio4 from "@/assets/servizio4.jpg";
import servizio5 from "@/assets/servizio5.jpg";

const services = [
  {
    image: servizio1,
    title: "Consulenza Fiscale",
    description:
      "Assistenza completa in materia tributaria, dalla pianificazione fiscale alla gestione dei rapporti con l'Agenzia delle Entrate.",
  },
  {
    image: servizio2,
    title: "Consulenza Societaria",
    description:
      "Supporto nella costituzione, gestione e riorganizzazione di società, con attenzione agli aspetti giuridici e fiscali.",
  },
  {
    image: servizio3,
    title: "Dichiarazioni Fiscali",
    description:
      "Predisposizione e presentazione di dichiarazioni dei redditi, IVA, IRAP e ogni altro adempimento dichiarativo.",
  },
  {
    image: servizio4,
    title: "Contabilità e Bilanci",
    description:
      "Tenuta della contabilità ordinaria e semplificata, redazione di bilanci d'esercizio e situazioni patrimoniali.",
  },
  {
    image: servizio5,
    title: "Pianificazione Tributaria",
    description:
      "Strategie di ottimizzazione fiscale lecita per imprese e professionisti, nel rispetto della normativa vigente.",
  },
];

const ServicesPreview = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 ${visible ? "fade-up" : "opacity-0"}`}>
          <p className="text-sm tracking-[0.25em] uppercase text-accent mb-4">Aree di Competenza</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-6">
            I Nostri Servizi
          </h2>
          <div className="w-12 h-px bg-accent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`bg-card rounded-lg overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow duration-300 ${visible ? "fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 ${visible ? "fade-up" : "opacity-0"}`} style={{ animationDelay: "500ms" }}>
          <Link
            to="/servizi"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg text-sm font-medium tracking-wide hover:bg-accent transition-colors duration-300"
          >
            Scopri tutti i servizi
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
