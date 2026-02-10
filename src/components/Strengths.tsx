import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import dettaglioImage from "@/assets/dettaglio.jpg";

const strengths = [
  {
    title: "Competenza Specialistica",
    description: "Aggiornamento professionale continuo e conoscenza approfondita della normativa fiscale e tributaria italiana.",
  },
  {
    title: "Rapporto Diretto",
    description: "Un unico referente professionale per ogni pratica, garantendo continuità e attenzione personalizzata.",
  },
  {
    title: "Riservatezza Assoluta",
    description: "Massima tutela della privacy e delle informazioni dei nostri clienti, nel pieno rispetto del segreto professionale.",
  },
  {
    title: "Tempestività",
    description: "Risposte rapide e puntuali alle esigenze dei clienti, con monitoraggio costante delle scadenze fiscali.",
  },
];

const Strengths = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 ${visible ? "fade-up" : "opacity-0"}`}>
          <p className="text-sm tracking-[0.25em] uppercase text-accent mb-4">Perché Sceglierci</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-6">
            I Nostri Punti di Forza
          </h2>
          <div className="w-12 h-px bg-accent mx-auto" />
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {strengths.map((item, index) => (
              <div
                key={item.title}
                className={`bg-card rounded-lg border border-border shadow-sm p-6 ${visible ? "fade-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="font-display text-lg font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <div className={`rounded-lg overflow-hidden shadow-lg ${visible ? "fade-in" : "opacity-0"}`} style={{ animationDelay: "300ms" }}>
            <img
              src={dettaglioImage}
              alt="Dettaglio dello studio professionale"
              className="w-full h-80 lg:h-[28rem] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Strengths;
