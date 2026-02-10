import studioImage from "@/assets/studio.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const About = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="studio" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${visible ? "fade-up" : "opacity-0"}`}
        >
          <div>
            <p className="text-sm tracking-[0.25em] uppercase text-accent mb-4">Lo Studio</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-8">
              Professionalità e competenza al Vostro servizio
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              Lo Studio Associato del Dott. Federico Bosco opera nel settore della consulenza fiscale,
              societaria e contabile, offrendo ai propri clienti un servizio personalizzato,
              rigoroso e orientato alla tutela dei loro interessi.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Con sede a Milano, lo studio si rivolge a imprese, società e professionisti che
              necessitano di un'assistenza qualificata in ambito tributario, nella redazione di
              bilanci, nella pianificazione fiscale e nell'adempimento degli obblighi normativi.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img
              src={studioImage}
              alt="Studio del Dott. Federico Bosco a Milano"
              className="w-full h-80 lg:h-96 object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
