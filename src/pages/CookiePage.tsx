import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CookiePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-8">
                Cookie Policy
              </h1>
              <div className="w-12 h-px bg-accent mb-10" />

              <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground leading-relaxed">
                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">1. Cosa sono i Cookie</h2>
                <p>
                  I cookie sono piccoli file di testo che vengono memorizzati sul dispositivo dell'utente
                  durante la navigazione su un sito web. Servono a migliorare l'esperienza di navigazione,
                  a ricordare le preferenze dell'utente e a raccogliere informazioni statistiche aggregate
                  sull'utilizzo del sito.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">2. Tipologie di Cookie Utilizzati</h2>
                <p>
                  Il presente sito web utilizza esclusivamente cookie tecnici necessari al corretto
                  funzionamento del sito. Non vengono utilizzati cookie di profilazione, cookie pubblicitari
                  o cookie di terze parti per finalità di marketing.
                </p>
                <p>
                  <strong className="text-primary">Cookie tecnici:</strong> Sono essenziali per la navigazione
                  del sito e per l'utilizzo delle sue funzionalità. Senza questi cookie, alcune parti del
                  sito potrebbero non funzionare correttamente.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">3. Durata dei Cookie</h2>
                <p>
                  I cookie tecnici utilizzati dal presente sito sono cookie di sessione, che vengono
                  automaticamente cancellati alla chiusura del browser. Non vengono utilizzati cookie
                  persistenti.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">4. Gestione dei Cookie</h2>
                <p>
                  L'utente può gestire le preferenze relative ai cookie direttamente attraverso le
                  impostazioni del proprio browser. La disabilitazione dei cookie tecnici potrebbe
                  compromettere il corretto funzionamento del sito.
                </p>
                <p>
                  Di seguito le istruzioni per la gestione dei cookie nei principali browser:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Google Chrome: Impostazioni → Privacy e sicurezza → Cookie</li>
                  <li>Mozilla Firefox: Opzioni → Privacy e sicurezza → Cookie</li>
                  <li>Safari: Preferenze → Privacy → Cookie</li>
                  <li>Microsoft Edge: Impostazioni → Privacy → Cookie</li>
                </ul>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">5. Base Giuridica</h2>
                <p>
                  L'utilizzo dei cookie tecnici non richiede il consenso dell'utente ai sensi dell'art. 122,
                  comma 1, del Codice in materia di protezione dei dati personali (D.Lgs. 196/2003) e
                  successive modifiche, in quanto strettamente necessari per l'erogazione del servizio
                  richiesto dall'utente.
                </p>

                <h2 className="font-display text-xl font-semibold text-primary mt-8 mb-4">6. Contatti</h2>
                <p>
                  Per qualsiasi informazione relativa all'utilizzo dei cookie sul presente sito web,
                  è possibile contattare lo Studio Associato del Dott. Federico Bosco all'indirizzo email
                  segreteria@fb-associati.it o al numero di telefono +39 02 3675 6717.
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

export default CookiePage;
