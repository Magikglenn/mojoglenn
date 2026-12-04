import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const MentionsLegales = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Mentions légales et données personnelles | Glenn Le Bourhis</title>
        <meta name="description" content="Mentions légales, hébergement et traitement des données personnelles du site de Glenn Le Bourhis, MOJO." />
        <link rel="canonical" href="https://glenn.bzh/mentions-legales" />
      </Helmet>
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <Button variant="ghost" asChild className="mb-8">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>
        </Button>

        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-12">
          Mentions légales
        </h1>

        <div className="max-w-3xl space-y-10 text-muted-foreground">
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Éditeur du site
            </h2>
            <p className="leading-relaxed">
              Glenn Le Bourhis<br />
              Consultant en communication et stratégie de marque<br />
              SIRET : 440 400 851 000 67<br />
              Bretagne, France<br />
              Email : connexion@glenn.bzh<br />
              Téléphone : 06 81 49 98 40
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Hébergement
            </h2>
            <p className="leading-relaxed">
              Le site glenn.bzh est hébergé par Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis (<a href="https://www.netlify.com" target="_blank" rel="noopener noreferrer" className="underline">netlify.com</a>).<br />
              L'adresse mojoglenn.lovable.app et certains médias sont hébergés par Lovable. Les services de contact sont fournis par Lovable Cloud.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Propriété intellectuelle
            </h2>
            <p className="leading-relaxed">
              L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, etc.) est la propriété exclusive de Glenn Le Bourhis, à l'exception des marques, logos ou contenus appartenant à d'autres sociétés partenaires ou auteurs.
            </p>
            <p className="leading-relaxed mt-4">
              Toute reproduction, distribution, modification, adaptation, retransmission ou publication, même partielle, de ces différents éléments est strictement interdite sans l'accord exprès par écrit de Glenn Le Bourhis.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Données personnelles
            </h2>
            <p className="leading-relaxed">
              Glenn Le Bourhis est responsable du traitement des informations transmises via les formulaires : nom, entreprise, email, téléphone et contenu de votre demande. Ces informations sont utilisées pour répondre à votre demande et préparer une éventuelle prestation, sur la base des démarches précontractuelles que vous sollicitez. Elles ne sont pas publiées ni utilisées pour un envoi promotionnel automatique.
            </p>
            <p className="leading-relaxed mt-4">
              Les informations passent par les prestataires techniques nécessaires à l'hébergement et à l'envoi des messages (Netlify, Lovable Cloud et, pour le questionnaire externe, Tally). Elles sont conservées pendant le traitement de votre demande et, en cas de prestation, pendant les durées légalement applicables. Vous disposez, selon les conditions prévues par le RGPD, de droits d'accès, de rectification, de suppression, d'opposition, de limitation et de portabilité.
            </p>
            <p className="leading-relaxed mt-4">
              Pour exercer ces droits ou pour toute question relative au traitement de vos données, vous pouvez nous contacter à l'adresse : connexion@glenn.bzh. Vous pouvez également adresser une réclamation à la CNIL (cnil.fr).
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Cookies
            </h2>
            <p className="leading-relaxed">
              Les lecteurs YouTube ne sont chargés qu'après votre clic sur une vidéo, avec le domaine youtube-nocookie.com. Les miniatures sont fournies par YouTube et les polices par Google Fonts : ces services reçoivent les informations techniques nécessaires à leur chargement. Aucune acceptation des cookies n'est déduite de votre simple navigation. Les sites externes ouverts depuis ce site appliquent leurs propres politiques.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Limitation de responsabilité
            </h2>
            <p className="leading-relaxed">
              Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes.
            </p>
          </section>
      </div>
      <Footer />
    </div>
    </div>
  );
};

export default MentionsLegales;
