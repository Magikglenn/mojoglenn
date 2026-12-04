import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet><title>Page introuvable | Glenn Le Bourhis</title><meta name="robots" content="noindex" /></Helmet>
      <Navbar />
      <div className="flex flex-1 items-center justify-center pt-32 pb-16">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">Cette page n'existe pas ou a été déplacée.</p>
          <Button asChild><Link to="/">Retour à l’accueil</Link></Button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
