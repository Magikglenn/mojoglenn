import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, FileText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TrustSection } from "@/components/TrustSection";
import { ContactSection } from "@/components/ContactSection";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import glennPositionnementAsset from "@/assets/glenn-atelier-positionnement.jpg.asset.json";

const glennPositionnement = new URL(
  glennPositionnementAsset.url,
  "https://mojoglenn.lovable.app",
).href;

const decisions = [
  {
    title: "Votre promesse",
    text: "Ce que vous changez pour vos clients, en une phrase.",
  },
  {
    title: "Votre positionnement",
    text: "Ce qui vous rend différent de vos concurrents.",
  },
  {
    title: "Vos cibles",
    text: "À qui vous parlez en priorité, et ce qui les fait décider.",
  },
  {
    title: "Vos messages forts",
    text: "Les 3 idées que vos clients doivent retenir.",
  },
  {
    title: "Votre slogan",
    text: "Une phrase courte, qu'on retient et qu'on répète.",
  },
  {
    title: "Votre ton",
    text: "Comment vous parlez. Et comment vous ne parlez jamais.",
  },
  {
    title: "Vos sujets de posts",
    text: "Une liste de sujets LinkedIn et réseaux sociaux, alignés sur votre positionnement.",
  },
];

const costs = [
  {
    title: "Vos prospects vous oublient",
    text: "Un discours flou ne laisse aucune trace. Le cerveau retient ce qu'il peut se représenter.",
  },
  {
    title: "Vos devis se jouent au rabais",
    text: "Sans différence claire, la seule chose visible, c'est le montant.",
  },
  {
    title: "Chaque support repart de zéro",
    text: "Site, plaquette, LinkedIn : sans fil rouge, chacun raconte une autre histoire.",
  },
];

const steps = [
  {
    title: "Avant",
    text: "Je vous envoie un questionnaire. Vous y répondez à votre rythme. Je prépare l'atelier.",
  },
  {
    title: "Le jour J",
    text: "2 h 30 à 3 h en présentiel. On échange, on tranche, on valide.",
  },
  {
    title: "Après",
    text: "Vous recevez votre rapport de 20 pages.",
  },
];

const included = [
  "Questionnaire de préparation",
  "Atelier de 2 h 30 à 3 h en présentiel",
  "Rapport de 20 pages",
  "Les 7 décisions validées",
];

const faqs = [
  {
    q: "Je n'ai pas le temps.",
    a: "L'atelier dure une demi-journée. Le questionnaire se remplit à votre rythme. Ensuite, chaque décision vous fera gagner du temps sur tout ce que vous écrirez.",
  },
  {
    q: "Je suis loin de Rennes.",
    a: "L'atelier se fait en présentiel : c'est là qu'on avance le plus vite. Écrivez-moi, on trouve une solution.",
  },
  {
    q: "Et si le résultat ne me ressemble pas ?",
    a: "Rien n'est décidé sans vous. Chaque décision est discutée et validée pendant l'atelier.",
  },
  {
    q: "Je suis seul dans mon entreprise, c'est pour moi ?",
    a: "Oui. C'est même là que c'est le plus utile : vous êtes la voix de votre entreprise.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Atelier Positionnement",
  description:
    "En une demi-journée, définissez votre promesse, vos cibles, vos messages forts et votre slogan. Rapport de 20 pages inclus.",
  provider: {
    "@type": "Person",
    name: "Glenn Le Bourhis",
    url: "https://glenn.bzh/a-propos",
  },
  areaServed: [
    { "@type": "City", name: "Rennes" },
    { "@type": "AdministrativeArea", name: "Bretagne" },
  ],
  offers: {
    "@type": "Offer",
    price: "590",
    priceCurrency: "EUR",
    url: "https://glenn.bzh/offres/ateliers/positionnement",
    priceSpecification: {
      "@type": "PriceSpecification",
      price: "590",
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    },
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const AtelierPositionnement = () => {
  return (
    <>
      <Helmet>
        <title>Atelier Positionnement à Rennes | Glenn Le Bourhis, neuromarketing</title>
        <meta
          name="description"
          content="En une demi-journée, définissez votre promesse, vos cibles, vos messages forts et votre slogan. Rapport de 20 pages inclus. 590 € HT, à Rennes."
        />
        <link rel="canonical" href="https://glenn.bzh/offres/ateliers/positionnement" />
        <meta property="og:title" content="Atelier Positionnement à Rennes | Glenn Le Bourhis, neuromarketing" />
        <meta
          property="og:description"
          content="En une demi-journée, définissez votre promesse, vos cibles, vos messages forts et votre slogan. Rapport de 20 pages inclus. 590 € HT, à Rennes."
        />
        <meta property="og:url" content="https://glenn.bzh/offres/ateliers/positionnement" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={glennPositionnement} />
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main>
          <section className="section-mesh pt-32 pb-20 md:pt-40 md:pb-28">
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div>
                  <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">
                    Atelier · Rennes · ½ journée
                  </span>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6 leading-[1.08]">
                    Sachez enfin <span className="highlight-box">quoi dire</span>, et à qui.
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                    En une demi-journée, on décide ensemble de votre promesse, de vos messages forts et de votre ton.
                    Vous repartez avec un rapport de 20 pages, prêt à servir.
                  </p>
                  <Button variant="default" size="xl" asChild className="group">
                    <a href="#contact">
                      Réserver un appel découverte
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <p className="text-sm text-muted-foreground mt-4">590 € HT · en présentiel à Rennes</p>
                </div>

                <div className="relative max-w-lg mx-auto lg:ml-auto w-full overflow-hidden rounded-lg">
                  <div className="absolute inset-0 rounded-lg bg-primary/20 rotate-3" aria-hidden="true" />
                  <img
                    src={glennPositionnement}
                    alt="Glenn Le Bourhis animant un atelier de positionnement à Rennes"
                    className="relative w-full aspect-[4/5] object-cover object-top rounded-lg border border-border/50 shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </section>

          <section aria-label="La scène" className="py-20 md:py-28 border-y border-border/40">
            <div className="container mx-auto px-6">
              <div className="max-w-4xl mx-auto text-center font-display text-2xl md:text-4xl font-bold leading-snug space-y-3">
                <p>Vous êtes en rendez-vous.</p>
                <p>On vous demande ce que vous faites.</p>
                <p>Vous parlez deux minutes.</p>
                <p>En face, on hoche poliment la tête.</p>
                <p className="text-accent">Et on ne vous rappelle pas.</p>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-28 bg-card/40">
            <div className="container mx-auto px-6">
              <div className="max-w-5xl mx-auto">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12 md:mb-16 max-w-4xl leading-tight">
                  Quand on ne sait pas ce qui vous rend unique, on vous compare sur le prix.
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {costs.map((cost, index) => (
                    <article key={cost.title} className="bg-card rounded-2xl p-7 border border-border/50">
                      <span className="font-display text-accent text-sm font-bold tracking-[0.2em] block mb-6">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">
                        {cost.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">{cost.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-28">
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12 md:mb-16 text-center">
                  Vous repartez avec <span className="highlight-box">7 décisions.</span>
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {decisions.map((decision, index) => (
                    <article
                      key={decision.title}
                      className="bg-card rounded-2xl p-6 border border-border/50 card-hover"
                    >
                      <span className="font-display text-4xl font-bold text-accent block mb-6">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-xl font-bold text-foreground mb-3">{decision.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{decision.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-28 bg-card/40">
            <div className="container mx-auto px-6">
              <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                    Un rapport de 20 pages, prêt à servir.
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Toutes vos décisions, rédigées et argumentées. À transmettre à votre graphiste, à votre équipe, à
                    votre agence. Ou à garder sur votre bureau.
                  </p>
                </div>
                <div
                  className="bg-muted rounded-2xl min-h-[340px] p-8 flex items-center justify-center"
                  role="img"
                  aria-label="Emplacement pour une photo du rapport de positionnement de 20 pages"
                >
                  <div className="relative w-full max-w-[280px] aspect-[3/4] bg-card rounded-lg border border-border shadow-2xl p-7 -rotate-2">
                    <FileText className="text-accent mb-8" size={36} aria-hidden="true" />
                    <p className="font-display text-2xl font-bold text-foreground leading-tight mb-3">
                      Rapport de positionnement
                    </p>
                    <p className="text-accent font-semibold mb-8">20 pages · 7 décisions</p>
                    <div className="space-y-3" aria-hidden="true">
                      <div className="h-2 rounded-full bg-border w-full" />
                      <div className="h-2 rounded-full bg-border w-5/6" />
                      <div className="h-2 rounded-full bg-border w-full" />
                      <div className="h-2 rounded-full bg-border w-2/3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-28">
            <div className="container mx-auto px-6">
              <div className="max-w-5xl mx-auto">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12 md:mb-16 text-center">
                  Comment ça se passe.
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                  {steps.map((step, index) => (
                    <article key={step.title} className="relative border-t-2 border-accent/50 pt-8">
                      <span className="font-display text-sm font-bold text-accent tracking-[0.2em] block mb-4">
                        ÉTAPE 0{index + 1}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-foreground mb-4">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-24 bg-card/40">
            <div className="container mx-auto px-6">
              <div className="max-w-4xl mx-auto grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
                <img
                  src={glennPositionnement}
                  alt="Glenn Le Bourhis, consultant en neuromarketing"
                  className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover object-top border-4 border-accent/40 mx-auto"
                  loading="lazy"
                />
                <div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Qui je suis</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Je m'appelle Glenn Le Bourhis. 25 ans de stratégie de communication, en agence et chez l'annonceur.
                    J'enseigne le neuromarketing à Paris et je suis l'auteur de <em>Bullshit Marketing</em>. Mon métier :
                    traduire ce qu'on sait du cerveau en mots qui font choisir.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <TrustSection />

          <section className="py-20 md:py-28">
            <div className="container mx-auto px-6">
              <div className="max-w-xl mx-auto bg-card rounded-3xl border-2 border-accent/60 p-8 md:p-12 text-center shadow-2xl">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Atelier Positionnement
                </h2>
                <p className="font-display text-5xl md:text-6xl font-bold text-accent mb-8">590 € HT</p>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-5">Inclus</p>
                <ul className="space-y-4 text-left mb-10">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-foreground">
                      <Check className="text-accent shrink-0 mt-0.5" size={20} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="default" size="xl" asChild className="group w-full sm:w-auto">
                  <a href="#contact">
                    Réserver un appel découverte
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-24 bg-card/40">
            <div className="container mx-auto px-6">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">Et après ?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                  Une fois votre positionnement posé, je peux écrire vos posts LinkedIn ou vous accompagner sur 6 mois.
                </p>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Button variant="outline" size="lg" asChild className="group h-auto py-5">
                    <Link to="/#offers">
                      Écrire vos posts LinkedIn
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="group h-auto py-5">
                    <Link to="/#offers">
                      Vous accompagner sur 6 mois
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-28">
            <div className="container mx-auto px-6">
              <div className="max-w-3xl mx-auto">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12 text-center">
                  Questions fréquentes
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={faq.q}
                      value={`faq-${index}`}
                      className="bg-card rounded-xl border border-border/50 px-6 md:px-8 data-[state=open]:border-accent/40 transition-colors"
                    >
                      <AccordionTrigger className="font-display text-left text-lg font-bold text-foreground hover:text-accent py-6 hover:no-underline">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-6">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          <section className="bg-primary text-primary-foreground py-20 md:py-28">
            <div className="container mx-auto px-6 text-center">
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-8">Prêt à savoir quoi dire ?</h2>
              <Button
                size="xl"
                asChild
                className="group bg-primary-foreground text-primary border-primary-foreground hover:bg-primary-foreground/90"
              >
                <a href="#contact">
                  Réserver un appel découverte
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </section>

          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AtelierPositionnement;
