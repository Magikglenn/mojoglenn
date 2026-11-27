import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, BookOpen, Expand, FileText, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import heroImg from "@/assets/livre-hero-studio-bleu.webp.asset.json";
import secretImg from "@/assets/livre-secret-marketing.webp.asset.json";
import moucheImg from "@/assets/livre-pub-mouche.webp.asset.json";
import ouvertImg from "@/assets/livre-ouvert-petit-dejeuner.webp.asset.json";
import auteurImg from "@/assets/livre-glenn-auteur.webp.asset.json";
import podcastImg from "@/assets/livre-podcast-micro.webp.asset.json";
import ogImg from "@/assets/og.jpg.asset.json";

const PDF_URL = "/downloads/bullshit-marketing-extrait-10-pages.pdf";
// glenn.bzh is hosted on Netlify, which does not serve Lovable's asset route.
// Keep the original asset pointers and resolve them on the published Lovable host.
const assetUrl = (asset: { url: string }) => new URL(asset.url, "https://mojoglenn.lovable.app").href;
const OG_URL = assetUrl(ogImg);

const stores = [
  { label: "Précommander chez Fnac", href: "https://www.fnac.com/a23808483/Glenn-Le-Bourhis-Bullshit-Marketing" },
  { label: "Précommander chez Amazon", href: "https://www.amazon.fr/Bullshit-Marketing-Pourquoi-cerveau-mythos/dp/2488886297/ref=tmm_pap_swatch_0" },
  { label: "Précommander chez Cultura", href: "https://www.cultura.com/p-bullshit-marketing-9782488886291.html" },
];

const questions = [
  { q: "La mouche dans l’urinoir, vraiment ?", d: "Retour sur une anecdote devenue incontournable dans les présentations sur le comportement humain." },
  { q: "Utilise-t-on vraiment 10 % de notre cerveau ?", d: "L’origine d’un chiffre qui a traversé les générations." },
  { q: "Qui a dessiné la pyramide de Maslow ?", d: "L’histoire d’un modèle qu’on a tous vu en formation." },
  { q: "Pourquoi vise-t-on 10 000 pas par jour ?", d: "L’enquête derrière un chiffre rond qu’on retrouve jusque dans nos montres." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "Bullshit Marketing",
  alternativeHeadline: "Pourquoi votre cerveau adore les mythos",
  author: { "@type": "Person", name: "Glenn Le Bourhis", url: "https://glenn.bzh/a-propos" },
  publisher: { "@type": "Organization", name: "Éditions Prochain Chapitre" },
  isbn: "9782488886291",
  inLanguage: "fr",
  image: OG_URL,
  url: "https://glenn.bzh/livre",
  offers: stores.map((s) => ({ "@type": "Offer", url: s.href, price: "22.90", priceCurrency: "EUR", availability: "https://schema.org/PreOrder" })),
};

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const Livre = () => (
  <>
    <Helmet>
      <title>Bullshit Marketing — Le livre de Glenn Le Bourhis</title>
      <meta name="description" content="Pourquoi votre cerveau adore les mythos. Découvrez Bullshit Marketing de Glenn Le Bourhis, lisez un extrait et précommandez le livre." />
      <link rel="canonical" href="https://glenn.bzh/livre" />
      <meta property="og:type" content="book" />
      <meta property="og:title" content="Bullshit Marketing — Le livre de Glenn Le Bourhis" />
      <meta property="og:description" content="Pourquoi votre cerveau adore les mythos. Découvrez Bullshit Marketing de Glenn Le Bourhis, lisez un extrait et précommandez le livre." />
      <meta property="og:url" content="https://glenn.bzh/livre" />
      <meta property="og:image" content={OG_URL} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={OG_URL} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
    <Navbar />
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-6 grid lg:grid-cols-[45fr_55fr] gap-12 lg:gap-14 items-center">
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em] mb-5 block">Le livre · Glenn Le Bourhis</span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-5">Bullshit Marketing</h1>
            <p className="font-display text-2xl md:text-3xl font-bold mb-6"><span className="highlight-box">Pourquoi votre cerveau adore les mythos</span></p>
            <p className="text-lg text-muted-foreground mb-2">par <span className="text-foreground font-semibold">Glenn Le Bourhis</span></p>
            <p className="text-xl md:text-2xl text-foreground leading-snug mb-8">Le seul vrai secret du marketing est dans ces pages</p>
            <ul className="flex flex-wrap gap-2 mb-10 text-sm">
              <li className="rounded-full border border-border/60 px-4 py-2 text-muted-foreground">Éditions Prochain Chapitre</li>
              <li className="rounded-full border border-border/60 px-4 py-2 text-muted-foreground">Sortie en janvier 2027</li>
              <li className="rounded-full border border-accent/60 px-4 py-2 text-foreground font-semibold">22,90 € TTC</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="hero" size="lg" className={focusRing}><a href="#precommander">Précommander le livre <ArrowRight className="w-4 h-4" /></a></Button>
              <Button asChild variant="outline" size="lg" className={focusRing}><a href={PDF_URL} target="_blank" rel="noopener noreferrer"><FileText className="w-4 h-4" /> Lire les 10 premières pages</a></Button>
            </div>
          </div>
          <img src={assetUrl(heroImg)} alt="Pile de livres Bullshit Marketing et un exemplaire debout, couverture visible, sur fond de studio bleu" width={1672} height={941} className="w-full h-auto rounded-2xl shadow-2xl" fetchPriority="high" />
        </div>
      </section>

      {/* LE LIVRE */}
      <section id="le-livre" className="scroll-mt-28 py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-8">Les histoires façonnent nos vies. <span className="highlight-box">Le marketing l’a bien compris.</span></h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p><strong className="text-foreground">Bullshit Marketing</strong> : c'est un livre pour tous ceux qui veulent comprendre l'impact des histoires sur leur vie quotidienne, comment elles façonnent nos décisions, nos goûts et nos choix, et comment le marketing est capable de créer des cultures entières.</p>
              <p>Bullshit marketing explore la puissance du storytelling pour révéler comment les marques s’inscrivent dans nos vies. Mais c'est aussi un livre qui décortique ces mécaniques et qui démonte <strong className="text-foreground">plus de 50 idées reçues</strong> que les professionnels de la communication colportent depuis des décennies parfois.</p>
              <p>Une mise à jour honnête et documentée sur une meilleure façon de faire ce métier.</p>
            </div>
          </div>
          <img src={assetUrl(secretImg)} alt="Le livre Bullshit Marketing en studio avec l’accroche « Le secret du marketing »" width={1122} height={1402} loading="lazy" className="w-full max-w-md lg:max-w-lg mx-auto h-auto rounded-2xl shadow-xl" />
        </div>
      </section>

      {/* HISTOIRES */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">Vous connaissez l’histoire. <span className="highlight-box">Mais connaissez-vous son origine ?</span></h2>
            <p className="text-lg text-muted-foreground leading-relaxed">Des chiffres qu’on répète. Des anecdotes qu’on enseigne. Des modèles qu’on retrouve dans toutes les présentations. J’ai eu envie de remonter à la source.</p>
          </div>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
            <div>
              <ul className="divide-y divide-border/60 border-y border-border/60">
                {questions.map((x) => (
                  <li key={x.q} className="py-7">
                    <h3 className="font-display text-xl md:text-2xl font-bold mb-2">{x.q}</h3>
                    <p className="text-muted-foreground text-lg">{x.d}</p>
                  </li>
                ))}
              </ul>
              <Button asChild variant="hero" size="lg" className={`mt-10 ${focusRing}`}><a href="#extrait">Découvrir les premières pages <ArrowRight className="w-4 h-4" /></a></Button>
            </div>
            <img src={assetUrl(moucheImg)} alt="Affiche Bullshit Marketing illustrée par la mouche dans l’urinoir, avec titre, prix et mention de sortie" width={1080} height={1350} loading="lazy" className="w-full max-w-md mx-auto h-auto rounded-2xl shadow-xl" />
          </div>
        </div>
      </section>

      {/* EXTRAIT */}
      <section id="extrait" className="scroll-mt-28 py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6"><span className="highlight-box">Ouvrez le livre.</span></h2>
            <p className="text-lg text-muted-foreground leading-relaxed">Des enquêtes, des anecdotes, des illustrations et des sources. Voici un aperçu de ce qui vous attend dans Bullshit Marketing.</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <button type="button" className={`group relative block w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl ${focusRing}`} aria-label="Agrandir l’aperçu de la double page sur l’invention du petit-déjeuner américain">
                <img src={assetUrl(ouvertImg)} alt="Double page intérieure de Bullshit Marketing consacrée à l’invention du petit-déjeuner américain" width={1920} height={1280} loading="lazy" className="w-full h-auto" />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-background/90 px-4 py-2 text-sm font-semibold text-foreground"><Expand className="w-4 h-4" /> Agrandir</span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] w-auto p-2 sm:p-4 bg-background border-border [&>button:last-child]:hidden">
              <DialogTitle className="sr-only">Aperçu intérieur du livre</DialogTitle>
              <DialogDescription className="sr-only">Double page sur l’invention du petit-déjeuner américain.</DialogDescription>
              <img src={assetUrl(ouvertImg)} alt="Double page intérieure de Bullshit Marketing consacrée à l’invention du petit-déjeuner américain" className="max-h-[85vh] w-auto h-auto mx-auto" />
              <DialogClose asChild>
                <Button variant="hero" size="sm" className={`absolute top-3 right-3 ${focusRing}`} aria-label="Fermer l’aperçu"><X className="w-4 h-4" /> Fermer</Button>
              </DialogClose>
            </DialogContent>
          </Dialog>
          <div className="flex justify-center mt-10">
            <Button asChild variant="hero" size="lg" className={focusRing}><a href={PDF_URL} target="_blank" rel="noopener noreferrer"><FileText className="w-4 h-4" /> Lire les 10 premières pages — PDF</a></Button>
          </div>
        </div>
      </section>

      {/* AUTEUR */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-center">
          <div className="max-w-sm sm:max-w-md mx-auto w-full aspect-[4/5] lg:aspect-[5/6] rounded-2xl overflow-hidden shadow-xl">
            <img src={assetUrl(auteurImg)} alt="Glenn Le Bourhis, auteur, assis dans un fauteuil bleu sur fond bleu" width={1536} height={1920} loading="lazy" className="w-full h-full object-cover object-bottom" />
          </div>
          <div className="max-w-xl">
            <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em] mb-5 block">L’auteur</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-8"><span className="highlight-box">Glenn Le Bourhis</span></h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>J’ai passé 25 ans à faire de la communication. J’ai utilisé des matrices, cité des études et raconté des histoires. Et puis j’ai eu envie de vérifier d’où tout ça venait.</p>
              <p>Aujourd’hui, je suis consultant en stratégie de communication, spécialiste du neuromarketing, formateur et conférencier. J’accompagne les entreprises pour comprendre ce qui attire l’attention, inspire confiance et donne envie d’agir.</p>
              <p>Bullshit Marketing prolonge ce travail, avec quelques comptes à régler avec mes anciennes slides.</p>
            </div>
            <Link to="/conferences" className={`inline-flex items-center gap-2 mt-8 text-accent font-semibold hover:underline rounded ${focusRing}`}>Découvrir mes conférences <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* CONVERSATION */}
      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-6">
          <img src={assetUrl(podcastImg)} alt="Le livre Bullshit Marketing à côté d’un micro de podcast, avec le texte « Pourquoi votre cerveau adore les mythos »" width={1672} height={941} loading="lazy" className="w-full h-auto rounded-2xl shadow-2xl" />
          <div className="max-w-2xl mx-auto text-center mt-10">
            <p className="text-xl text-foreground leading-relaxed mb-6">Vous animez un podcast, organisez une rencontre ou cherchez un intervenant ? Parlons storytelling, idées reçues et marketing.</p>
            <Link to="/conferences#contact-conference" className={`inline-flex items-center gap-2 text-accent font-semibold text-lg hover:underline rounded ${focusRing}`}>Parlons-en <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* PRÉCOMMANDES */}
      <section id="precommander" className="scroll-mt-28 py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-6 text-center">
          <BookOpen className="w-10 h-10 text-accent mx-auto mb-6" aria-hidden="true" />
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">Précommandez <span className="highlight-box">Bullshit Marketing</span></h2>
          <p className="text-lg text-muted-foreground mb-2">Sortie en janvier 2027 aux Éditions Prochain Chapitre.</p>
          <p className="font-display text-3xl font-bold text-foreground mb-10">22,90 € TTC</p>
          <div className="flex flex-col md:flex-row justify-center gap-4 max-w-4xl mx-auto">
            {stores.map((s) => (
              <Button key={s.label} asChild variant="hero" size="lg" className={`flex-1 min-h-14 ${focusRing}`}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              </Button>
            ))}
          </div>
          <p className="font-display text-2xl md:text-3xl font-bold mt-14 mb-4">Le seul vrai secret du marketing est dans ces pages</p>
          <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-accent font-semibold hover:underline rounded ${focusRing}`}><FileText className="w-4 h-4" /> Lire les 10 premières pages</a>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Livre;
