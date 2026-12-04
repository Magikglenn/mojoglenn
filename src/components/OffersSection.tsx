import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const supports = ["Un mail", "Une newsletter", "Un flyer", "Une plaquette", "Une page de site", "Une présentation", "Un pitch", "Un post LinkedIn"];
const decisions = ["Votre promesse", "Votre positionnement", "Vos cibles", "Vos messages forts", "Votre slogan", "Votre ton", "Vos sujets de posts"];

// Réalisations vidéo (IDs YouTube).
const videos: { title: string; id: string }[] = [
  { title: "Relou", id: "LmfYzhXsZgc" },
  { title: "Pioche", id: "hQiUX_mwb8I" },
  { title: "Breizh Transat", id: "Fz4_nn4oKZc" },
  { title: "Klaxon", id: "AFIrLvpKYPk" },
  { title: "Global", id: "RCuP73o8548" },
  { title: "Culturevap", id: "yYwhn5vVWhQ" },
];

const avantPitch =
  "Bonjour à tous, je m'appelle Pierrick Roinson, dirigeant de la société Carpe Diem, basée à Saint-Gilles, et je suis formateur dans l'assistance aux PMR dans les transports, le maritime, le secours et les ERP. Nous avons conçu et breveté auprès de l'INPI en 2025 MobiSafe, un dispositif de transfert manuel innovant, ergonomique et polyvalent, inspiré du lève-personne, en toile polyester enduite haute résistance, doté de 10 poignées préformées, d'une charge admissible de 140 kg pour un poids inférieur à 2 kg. Il permet d'optimiser les transferts lit-fauteuil, fauteuil-fauteuil et le relevage en espace contraint, tout en limitant les TMS des aidants, sans machine, sans batterie et sans compresseur. Le marché est exponentiel : 650 000 utilisateurs de fauteuil roulant manuel, un marché du grand âge de 30 milliards d'euros, et 90 % des maladies professionnelles liées aux TMS. Nos cibles sont les EHPAD, le secteur hospitalier, les SDIS, les ambulanciers, le transport aérien, les collectivités, les particuliers, les aidants, l'hôtellerie et le handisport. Nous cherchons des partenaires pour accélérer l'industrialisation, obtenir l'inscription LPPR et nous déployer au niveau national, européen et mondial. N'hésitez pas à me contacter. Merci.";

const apresPitch = [
  "Qui, ici, a un parent âgé ?", "Un jour, il tombera.", "Dans la salle de bain, entre la baignoire et le lavabo.",
  "Et vous serez deux, à genoux, à essayer de le relever par les bras, par le pantalon.", "Lui aura mal.", "Vous aussi.",
  "Je m'appelle Pierrick.", "Depuis plus de vingt ans, je travaille avec ceux qui portent les autres : pompiers, ambulanciers, agents d'aéroport.",
  "Ce geste, je l'ai vu partout.", "Alors j'ai créé MobiSafe.", "MobiSafe, c'est le brancard de poche.", "Vous en avez un chez vous.",
  "Et le jour où ça arrive, vous êtes content de l'avoir.", "C'est un harnais.", "Il pèse le poids de deux paquets de sucre.", "Il tient dans un sac.",
  "Il est prêt en 30 secondes, là où un lève-personne électrique demande souvent vingt minutes d'attente, au sol.",
  "Il passe partout : la salle de bain, l'escalier, la cabine d'avion.", "Un lève-personne coûte entre 1 500 et 5 000 euros.", "MobiSafe, 499.",
  "Pour un employeur, un seul arrêt de travail pour mal de dos coûte déjà des milliers d'euros.", "Il équipe déjà des aéroports et des ambulanciers.",
  "Il est breveté.", "Et il est fabriqué ici, en Ille-et-Vilaine.", "MobiSafe.", "Le brancard de poche.",
];

const Label = ({ children, tone = "vert" }: { children: React.ReactNode; tone?: "vert" | "gris" }) => (
  <p className={`text-xs font-bold uppercase tracking-[0.15em] mb-3 ${tone === "vert" ? "text-vert" : "text-muted-foreground"}`}>{children}</p>
);

const btnSecondary = "inline-flex items-center justify-center gap-2 rounded-md border border-foreground/40 px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-foreground/10 transition-colors";
const BlockTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 tracking-tight">{children}</h3>
);

const PriceRow = ({ label, price, highlight }: { label: string; price: string; highlight?: boolean }) => (
  <div className={`flex justify-between gap-4 py-1.5 px-2 rounded ${highlight ? "bg-foreground/10" : ""}`}>
    <span className="text-foreground/90">{label}</span>
    <span className="font-bold text-foreground whitespace-nowrap">{price}</span>
  </div>
);

export const OffersSection = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="offers" className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* A. En-tête */}
        <div className="mb-20 max-w-4xl">
          <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Offres</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
            Tout ce qui s'écrit dans votre entreprise peut <span className="text-accent">convaincre davantage.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Mon métier : écrire pour que le cerveau de vos clients comprenne, retienne et choisisse. Votre entreprise, plutôt qu'une autre.
          </p>
          <ul className="flex flex-wrap gap-2">
            {supports.map((s) => (
              <li key={s} className="rounded-full border border-foreground/30 px-4 py-1.5 text-sm text-foreground/90">{s}</li>
            ))}
          </ul>
        </div>

        {/* B. Par où commencer */}
        <div className="mb-24">
          <BlockTitle>1. Par où commencer</BlockTitle>
          <div className="grid lg:grid-cols-3 gap-6">
            <article className="relative lg:col-span-2 bg-card rounded-lg border-2 border-accent p-8 lg:p-10 flex flex-col">
              <span className="absolute -top-3.5 left-8 bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Par où commencer</span>
              <h4 className="font-display text-3xl font-bold text-foreground mb-3 mt-2">Atelier Positionnement</h4>
              <p className="text-accent font-semibold text-lg mb-3">Une demi-journée pour savoir exactement quoi dire, et à qui.</p>
              <p className="text-muted-foreground mb-8">Pour vous si on vous demande encore "mais concrètement, tu fais quoi ?"</p>
              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div>
                  <Label>7 décisions prises ensemble</Label>
                  <ol className="space-y-1.5 text-foreground/90">
                    {decisions.map((d, i) => <li key={d}><span className="text-accent font-bold mr-2">{i + 1}.</span>{d}</li>)}
                  </ol>
                </div>
                <div>
                  <Label>Comment</Label>
                  <ul className="space-y-3 text-foreground/90">
                    <li><strong>Avant :</strong> un questionnaire pour préparer</li>
                    <li><strong>Le jour J :</strong> 2 h 30 à 3 h en présentiel</li>
                    <li><strong>Après :</strong> un rapport de 20 pages, prêt à transmettre</li>
                  </ul>
                </div>
              </div>
              <div className="mt-auto border-t border-border pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-display text-4xl font-bold text-foreground">590 € HT</p>
                <Link to="/offres/ateliers/positionnement" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                  Réserver un appel découverte <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </article>

            <div className="flex flex-col gap-6">
              {[
                { t: "Conférence SIMPLE!", s: "Le secret pour parler au cerveau.", d: "La méthode SCRIPTE a 7 lettres. Vous découvrez la première. Pour vos séminaires, réseaux et écoles.", p: "990 € HT", cta: "Voir la conférence", to: "/conferences" },
                { t: "Atelier Pitch Décisif", s: "Convaincre en 3 minutes.", d: "Votre pitch évalué sur 10 critères, puis réécrit et répété. En solo ou jusqu'à 6 personnes.", p: "350 € ½ journée · 450 € journée", cta: "Découvrir l'atelier", to: "/offres/ateliers/pitch-decisif" },
              ].map((c) => (
                <article key={c.t} className="flex-1 bg-card rounded-lg border border-border/50 p-7 flex flex-col">
                  <h4 className="font-display text-xl font-bold text-foreground mb-2">{c.t}</h4>
                  <p className="text-accent font-semibold mb-3">{c.s}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{c.d}</p>
                  <div className="mt-auto">
                    <p className="font-bold text-foreground text-lg mb-4">{c.p}</p>
                    <Link to={c.to} className={btnSecondary}>{c.cta}</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* C. Avant / Après */}
        <div className="mb-24">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 tracking-tight">Avant / Après</h3>
          <p className="text-muted-foreground mb-8">Mêmes faits. Autres mots. Autre résultat.</p>

          <article className="bg-card rounded-lg border border-border/50 overflow-hidden mb-6">
            <div className="grid md:grid-cols-2">
              <div className="bg-background/60 p-7">
                <Label tone="gris">Avant</Label>
                <div className="relative">
                  <p className={`text-sm text-muted-foreground leading-relaxed ${expanded ? "" : "max-md:line-clamp-6"}`}>{avantPitch}</p>
                  {!expanded && <div className="md:hidden pointer-events-none absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[hsl(var(--card))] to-transparent" />}
                </div>
                {!expanded && (
                  <button type="button" onClick={() => setExpanded(true)} className="md:hidden mt-3 text-sm font-semibold text-accent underline underline-offset-4">Lire tout</button>
                )}
              </div>
              <div className="p-7">
                <Label>Après</Label>
                <div className="space-y-2 text-[17px] text-foreground leading-relaxed">
                  {apresPitch.map((l, i) => <p key={i}>{l}</p>)}
                </div>
              </div>
            </div>
            <div className="bg-accent text-accent-foreground font-display font-bold text-lg px-7 py-5">
              Résultat : concours de startups remporté, face à 100 candidats.
            </div>
            <ul className="flex flex-wrap gap-2 px-7 py-5">
              {["Une scène", "Du concret", "Une phrase qu'on retient"].map((l) => (
                <li key={l} className="rounded-full border border-vert/60 px-3 py-1 text-xs font-semibold text-vert">{l}</li>
              ))}
            </ul>
          </article>

          <article className="bg-card rounded-lg border border-border/50 p-7 max-w-3xl">
            <div className="grid sm:grid-cols-2 gap-6 items-center mb-4">
              <div>
                <Label tone="gris">Avant</Label>
                <p className="text-2xl text-muted-foreground opacity-60 line-through decoration-1">« Détendez-vous »</p>
              </div>
              <div>
                <Label>Après</Label>
                <p className="font-display text-3xl md:text-4xl font-bold text-foreground">« Vous êtes brillants. »</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Slogan de Global Services. Le client devient le héros.</p>
          </article>
        </div>

        {/* D. Et ensuite */}
        <div>
          <BlockTitle>2. Et ensuite</BlockTitle>
          <div className="grid lg:grid-cols-3 gap-6">
            <article className="bg-card rounded-lg border border-border/50 p-7 flex flex-col">
              <h4 className="font-display text-xl font-bold text-foreground mb-2">Rédaction de posts LinkedIn</h4>
              <p className="text-accent font-semibold mb-3">Votre LinkedIn, tenu chaque semaine.</p>
              <span className="self-start rounded-full bg-vert/15 text-vert text-xs font-semibold px-3 py-1 mb-6">Après l'Atelier Positionnement</span>
              <Label tone="gris">Vous écrivez, je muscle</Label>
              <PriceRow label="Relecture et optimisation" price="50 €" />
              <p className="text-xs text-muted-foreground px-2 mb-5">par post, 2 posts minimum par mois</p>
              <Label tone="gris">J'écris pour vous</Label>
              <PriceRow label="Texte" price="90 €" />
              <PriceRow label="Texte + image ★" price="120 €" highlight />
              <PriceRow label="Texte + carrousel" price="150 €" />
              <div className="border-t border-dashed border-foreground/30 mt-3 pt-3">
                <PriceRow label="Option : je publie pour vous" price="+10 €" />
              </div>
              <p className="text-sm text-foreground/90 mt-5">Inclus : un point mensuel de 45 min, en visio ou en présentiel.</p>
              <p className="text-sm italic text-muted-foreground mt-3">Exemple : 4 posts avec image, publiés pour vous = 520 € HT/mois</p>
              <p className="text-xs text-muted-foreground mt-2 mb-6">Tarifs HT, par post.</p>
              <a href="#contact" className={`${btnSecondary} mt-auto self-start`}>Parlons-en</a>
            </article>

            <article className="bg-card rounded-lg border border-border/50 p-7 flex flex-col">
              <h4 className="font-display text-xl font-bold text-foreground mb-2">Accompagnement communication sur mesure</h4>
              <p className="text-accent font-semibold mb-6">6 mois pour que chaque support convainque.</p>
              <div className="space-y-4 mb-6">
                <div className="bg-background rounded-md p-5">
                  <p className="font-display font-bold text-foreground mb-1">Construire</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">Vous lancez ou relancez votre communication : stratégie, personas, cibles, forfait créations graphiques.</p>
                </div>
                <div className="bg-background rounded-md p-5">
                  <p className="font-display font-bold text-foreground mb-1">Transformer</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">Vos supports existent mais ne convainquent pas : analyse, réécriture (site, plaquettes, mailings, présentations) et ateliers pour former vos équipes à écrire.</p>
                </div>
              </div>
              <p className="text-sm text-foreground/90 mb-6">Chaque mois : un atelier en présentiel + un point de 45 min.</p>
              <div className="mt-auto">
                <p className="font-bold text-foreground text-lg mb-4">Sur devis</p>
                <a href="#contact" className={btnSecondary}>Parlons-en</a>
              </div>
            </article>

            <article className="bg-card rounded-lg border border-border/50 p-7 flex flex-col">
              <h4 className="font-display text-xl font-bold text-foreground mb-2">Création d'identité visuelle</h4>
              <p className="text-accent font-semibold mb-6">Des supports conçus pour être compris par le cerveau de vos clients.</p>
              <ul className="grid grid-cols-3 gap-2 mb-6">
                {videos.map((v) => {
                  const inner = (
                    <>
                      {v.id ? <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" /> : null}
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30"><Play className="w-6 h-6 text-white fill-white" aria-hidden /></span>
                    </>
                  );
                  return (
                    <li key={v.title} className="relative aspect-video rounded-md overflow-hidden bg-background">
                      {v.id ? (
                        <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Voir la vidéo ${v.title}`} className="absolute inset-0">{inner}</a>
                      ) : <div title={v.title} className="absolute inset-0">{inner}</div>}
                    </li>
                  );
                })}
              </ul>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">Logo, publicité, encarts, communiqué de presse, plaquette, PLV, enseigne, habillage, visuels réseaux sociaux.</p>
              <div className="mt-auto">
                <p className="font-bold text-foreground text-lg mb-4">Sur devis · réponse sous 48 h</p>
                <Link to="/offres/creation-identite-visuelle" className={btnSecondary}>Voir les réalisations</Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
