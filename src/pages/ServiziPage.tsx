import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
    description: "Assistenza completa in materia tributaria, dalla pianificazione fiscale alla gestione dei rapporti con l'Agenzia delle Entrate. Lo studio analizza la posizione fiscale del cliente proponendo soluzioni personalizzate nel pieno rispetto della normativa vigente.",
  },
  {
    image: servizio2,
    title: "Consulenza Societaria",
    description: "Supporto nella costituzione, gestione e riorganizzazione di società, con attenzione agli aspetti giuridici e fiscali. Assistenza in operazioni straordinarie, trasformazioni, fusioni, scissioni e cessioni di azienda.",
  },
  {
    image: servizio3,
    title: "Dichiarazioni Fiscali",
    description: "Predisposizione e presentazione di dichiarazioni dei redditi, IVA, IRAP e ogni altro adempimento dichiarativo. Verifica e controllo delle posizioni tributarie con monitoraggio costante delle scadenze.",
  },
  {
    image: servizio4,
    title: "Contabilità e Bilanci",
    description: "Tenuta della contabilità ordinaria e semplificata, redazione di bilanci d'esercizio e situazioni patrimoniali. Analisi economico-finanziaria e reporting periodico per il controllo di gestione.",
  },
  {
    image: servizio5,
    title: "Pianificazione Tributaria",
    description: "Strategie di ottimizzazione fiscale lecita per imprese e professionisti, nel rispetto della normativa vigente. Studio di piani fiscali a medio e lungo termine per la crescita sostenibile dell'attività.",
  },
];

const ServiziPage = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-6 lg:px-8">
            <div ref={ref} className={`text-center mb-16 ${visible ? "fade-up" : "opacity-0"}`}>
              <p className="text-sm tracking-[0.25em] uppercase text-accent mb-4">Aree di Competenza</p>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-primary mb-6">
                I Nostri Servizi
              </h1>
              <div className="w-12 h-px bg-accent mx-auto mb-8" />
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Lo Studio del Dott. Federico Bosco offre un'ampia gamma di servizi professionali per imprese, società e professionisti.
              </p>
            </div>

            <div className="max-w-5xl mx-auto space-y-12">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`bg-card rounded-lg border border-border shadow-sm overflow-hidden ${visible ? "fade-up" : "opacity-0"}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`grid grid-cols-1 md:grid-cols-2 ${index % 2 === 1 ? "md:grid-flow-dense" : ""}`}>
                    <div className={index % 2 === 1 ? "md:col-start-2" : ""}>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-64 md:h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-8 lg:p-10 flex flex-col justify-center">
                      <h2 className="font-display text-2xl font-semibold text-primary mb-4">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServiziPage;
