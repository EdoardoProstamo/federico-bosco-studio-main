import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-8">
                Privacy Policy
              </h1>
              <div className="w-12 h-px bg-accent mb-10" />

              <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground leading-relaxed">
                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">1. Titolare del Trattamento</h2>
                <p>
                  Il Titolare del trattamento dei dati personali è lo Studio Associato del Dott. Federico Bosco,
                  con sede in Via Vincenzo Foppa, 7 – Milano (MI), Italia. Per qualsiasi informazione relativa
                  al trattamento dei dati personali è possibile contattare lo studio all'indirizzo email
                  segreteria@fb-associati.it o al numero di telefono +39 02 3675 6717.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">2. Tipologie di Dati Raccolti</h2>
                <p>
                  I dati personali raccolti dal presente sito web includono dati di navigazione (indirizzo IP,
                  tipo di browser, sistema operativo, pagine visitate) acquisiti automaticamente durante
                  l'utilizzo del sito. Non vengono raccolti dati personali attraverso form di contatto o
                  sistemi di registrazione.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">3. Finalità del Trattamento</h2>
                <p>
                  I dati di navigazione sono trattati per garantire il corretto funzionamento del sito web,
                  per finalità statistiche aggregate e per la sicurezza informatica. Il trattamento avviene
                  nel rispetto dei principi di liceità, correttezza, trasparenza, limitazione delle finalità,
                  minimizzazione dei dati e limitazione della conservazione.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">4. Base Giuridica del Trattamento</h2>
                <p>
                  La base giuridica del trattamento dei dati di navigazione è il legittimo interesse del
                  Titolare a garantire la sicurezza e il corretto funzionamento del proprio sito web,
                  ai sensi dell'art. 6, comma 1, lett. f) del Regolamento UE 2016/679 (GDPR).
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">5. Conservazione dei Dati</h2>
                <p>
                  I dati di navigazione vengono conservati per il tempo strettamente necessario alle finalità
                  per le quali sono stati raccolti e, in ogni caso, per un periodo non superiore a quanto
                  previsto dalla normativa applicabile.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">6. Diritti dell'Interessato</h2>
                <p>
                  In conformità agli articoli 15-22 del GDPR, l'interessato ha il diritto di accedere ai
                  propri dati personali, di richiederne la rettifica, la cancellazione, la limitazione del
                  trattamento, la portabilità dei dati, nonché di opporsi al trattamento. Per esercitare
                  tali diritti è possibile contattare il Titolare ai recapiti sopra indicati.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">7. Modifiche alla Privacy Policy</h2>
                <p>
                  Il Titolare si riserva il diritto di apportare modifiche alla presente Privacy Policy in
                  qualsiasi momento, dandone comunicazione attraverso il presente sito web. Si consiglia
                  di consultare periodicamente questa pagina per prendere visione di eventuali aggiornamenti.
                </p>

                <p className="text-sm text-muted-foreground/70 mt-12">
                  Ultimo aggiornamento: Febbraio 2026
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
