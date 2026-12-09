import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";
import { YouTubeThumbnail } from "@/components/YouTubeThumbnail";
import { Button } from "@/components/ui/button";
import { portfolioVideos } from "@/lib/portfolio-videos";
import mojoVoodoo from "@/assets/mojo-voodoo.svg";
import logosGifAsset from "@/assets/logos-glenn-25-ans.gif.asset.json";

const logosGif = new URL(logosGifAsset.url, "https://mojoglenn.lovable.app").href;

const title = "Création d'identité visuelle à Rennes | Logo, supports | Glenn Le Bourhis";
const description = "Logos, publicités, plaquettes, PLV, enseignes : des identités pensées pour être comprises par le cerveau de vos clients. Réalisations en vidéo. Devis sous 48 h.";
const supports = ["Logo", "Publicité", "Encarts", "Communiqué de presse", "Plaquette", "PLV", "Enseigne", "Habillage", "Visuels réseaux sociaux"];

const CreationIdentiteVisuelle = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href="https://glenn.bzh/offres/creation-identite-visuelle" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://glenn.bzh/offres/creation-identite-visuelle" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
    <Navbar />
    <main>
      <header className="pt-36 pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-6">
          <p className="mb-5 text-sm font-semibold uppercase text-accent">Création d'identité visuelle</p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight tracking-normal md:text-6xl">
            Des identités qui ont une <span className="highlight-box">raison d'exister.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Un logo n'est pas un dessin. C'est une décision de positionnement, rendue visible. Voici quelques identités créées pour mes clients.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <a href="#contact">
              <img src={mojoVoodoo} alt="" className="h-5 w-5 opacity-70" />
              Demander un devis <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </header>

      <section aria-label="Réalisations en vidéo" className="pb-20 md:pb-24">
        <div className="container mx-auto grid grid-cols-1 gap-x-6 gap-y-10 px-6 md:grid-cols-3">
          {portfolioVideos.map((video) => (
            <article key={video.id}>
              <YouTubeThumbnail {...video} />
              <h2 className="mt-4 font-display text-xl font-bold tracking-normal">{video.title}</h2>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border py-14 md:py-16">
        <div className="container mx-auto px-6">
          <h2 className="mb-6 font-display text-3xl font-bold tracking-normal">Ce que je crée</h2>
          <ul className="flex flex-wrap gap-3">
            {supports.map((support) => (
              <li key={support} className="rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm text-foreground">{support}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pt-16 md:pt-24">
        <div className="container mx-auto px-6">
          <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="max-w-3xl">
            <h2 className="mb-6 font-display text-3xl font-bold tracking-normal md:text-4xl">Comment ça marche</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Chaque projet est différent : un logo peut être très simple ou très complexe. Je vous fais un devis précis, sous 48 h. Et pour une identité complète, on commence par l'Atelier Positionnement : on ne dessine pas un logo sans savoir ce qu'il doit dire.
            </p>
            <Button variant="link" className="mt-5 h-auto whitespace-normal px-0 text-base" asChild>
              <Link to="/offres/ateliers/positionnement">Découvrir l'Atelier Positionnement <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <figure className="mx-auto w-full max-w-md">
            <img src={logosGif} alt="Animation présentant des logos créés par Glenn Le Bourhis" width={1000} height={1000} loading="lazy" className="w-full rounded-lg" />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">Quelques logos que j'ai créé en 25 ans</figcaption>
          </figure>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default CreationIdentiteVisuelle;