import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    question: "Quali servizi offre lo Studio del Dott. Bosco?",
    answer: "Lo studio offre consulenza fiscale, societaria, contabile, assistenza nelle dichiarazioni fiscali e pianificazione tributaria per imprese, società e professionisti.",
  },
  {
    question: "Come posso richiedere un appuntamento?",
    answer: "È possibile contattare lo studio via email all'indirizzo segreteria@fb-associati.it oppure telefonicamente al numero +39 02 3675 6717. La segreteria provvederà a fissare un appuntamento con il Dott. Bosco.",
  },
  {
    question: "Lo studio si occupa anche di contabilità ordinaria?",
    answer: "Sì, lo studio gestisce sia la contabilità ordinaria sia quella semplificata, inclusa la redazione di bilanci d'esercizio e situazioni patrimoniali periodiche.",
  },
  {
    question: "Dove si trova lo studio?",
    answer: "Lo studio ha sede a Milano, in Via Vincenzo Foppa 7, facilmente raggiungibile con i mezzi pubblici.",
  },
  {
    question: "Le comunicazioni via email sono riservate?",
    answer: "Assolutamente sì. Tutte le comunicazioni inviate all'indirizzo dello studio vengono gestite dalla segreteria con la massima riservatezza e inoltrate direttamente al Dott. Federico Bosco.",
  },
];

const FAQ = () => {
  const { ref, visible } = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 ${visible ? "fade-up" : "opacity-0"}`}>
          <p className="text-sm tracking-[0.25em] uppercase text-accent mb-4">Domande Frequenti</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-6">
            FAQ
          </h2>
          <div className="w-12 h-px bg-accent mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-card rounded-lg border border-border shadow-sm overflow-hidden ${visible ? "fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-display text-base font-semibold text-primary pr-4">
                  {faq.question}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`text-accent flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 fade-in">
                  <p className="text-muted-foreground leading-relaxed text-sm">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
