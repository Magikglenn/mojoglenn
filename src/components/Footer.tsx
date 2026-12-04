import { Linkedin, Instagram, Phone, Mail, ArrowUpRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/glennlebourhis/",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/glennlebourhis/",
  },
];

export const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleTopClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    navigate("/");
  };

  return (
    <footer className="py-20 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 items-start mb-16">
          <div className="md:col-span-2">
            <a
              href="#"
              className="text-4xl font-display font-bold text-foreground hover:text-accent transition-colors tracking-tight inline-block mb-6"
              onClick={handleTopClick}
            >
              Glenn<span className="text-accent">.</span>
            </a>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Communication stratégique, branding et storytelling pour transformer votre image de marque.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-[0.2em] mb-6">Contact</h4>
            <div className="space-y-4">
              <a
                href="tel:0681499840"
                className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <Phone className="w-4 h-4" />
                <span>06 81 49 98 40</span>
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="mailto:connexion@glenn.bzh"
                className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <Mail className="w-4 h-4" />
                <span>connexion@glenn.bzh</span>
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-[0.2em] mb-6">Pages</h4>
            <div className="space-y-3">
              <Link to="/a-propos" className="block text-muted-foreground hover:text-accent transition-colors">
                À propos
              </Link>
              <Link to="/conferences" className="block text-muted-foreground hover:text-accent transition-colors">
                Conférences
              </Link>
              <Link to="/livre" className="block text-muted-foreground hover:text-accent transition-colors">
                Livre Bullshit Marketing
              </Link>
              <Link
                to="/neuromarketing-rennes"
                className="block text-muted-foreground hover:text-accent transition-colors"
              >
                Neuromarketing Rennes
              </Link>
              <Link to="/ateliers-du-futur" className="block text-muted-foreground hover:text-accent transition-colors">
                Les Ateliers du Futur
              </Link>
                            <Link to="/offres/ateliers" className="block text-muted-foreground hover:text-accent transition-colors">
                Ateliers &amp; formations
              </Link>
              <Link to="/offres/ateliers/positionnement" className="block text-muted-foreground hover:text-accent transition-colors">
                Atelier Positionnement
              </Link>
              <Link to="/offres/creation-identite-visuelle" className="block text-muted-foreground hover:text-accent transition-colors">
                Identité visuelle
              </Link>
              <Link to="/piloter-strategie-communication-entreprise" className="block text-muted-foreground hover:text-accent transition-colors">
                Piloter sa communication
              </Link>
              <Link to="/offres/ateliers/pitch-decisif" className="block text-muted-foreground hover:text-accent transition-colors">
                Pitch Décisif
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-[0.2em] mb-6">Suivez-moi</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Glenn Le Bourhis. Tous droits réservés. — Rennes, Bretagne, France</p>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <Link to="/mentions-legales" className="hover:text-accent transition-colors">
              Mentions légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
