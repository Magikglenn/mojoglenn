// scripts/prerender-heads.mjs
// Génère un fichier <route>.html par route (URL sans barre finale) avec un <head> complet (canonical + Open Graph),
// à partir du shell dist/index.html produit par Vite.
// Aucune dépendance, aucun navigateur. Tourne en quelques millisecondes.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

// Source unique de vérité, partagée avec src/components/Seo.tsx.
const SEO = JSON.parse(readFileSync("src/lib/seo-pages.json", "utf8"));
const SITE = SEO.site;
const DEFAULT_IMAGE = SEO.defaultImage;
const PAGES = SEO.pages.map(page => ({
  ...page,
  image: page.imageAsset
    ? new URL(JSON.parse(readFileSync(page.imageAsset, "utf8")).url, "https://mojoglenn.lovable.app").href
    : undefined,
}));

function esc(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Construit le bloc <head> SEO/OG pour une page.
function headBlock({ path, title, description, image, noindex, ogType }) {
  const url = path === "/" ? `${SITE}/` : `${SITE}${path}`;
  const t = esc(title);
  const d = esc(description);
  const img = esc(image || DEFAULT_IMAGE);
  return `    <title>${t}</title>
    ${noindex ? '<meta name="robots" content="noindex" data-rh="true" />' : ""}
    <meta data-rh="true" name="description" content="${d}" />
    <link data-rh="true" rel="canonical" href="${url}" />
    <meta data-rh="true" property="og:type" content="${ogType || "website"}" />
    <meta data-rh="true" property="og:site_name" content="Glenn Le Bourhis — Mojo" />
    <meta data-rh="true" property="og:locale" content="fr_FR" />
    <meta data-rh="true" property="og:title" content="${t}" />
    <meta data-rh="true" property="og:description" content="${d}" />
    <meta data-rh="true" property="og:url" content="${url}" />
    <meta data-rh="true" property="og:image" content="${img}" />
    <meta data-rh="true" name="twitter:card" content="summary_large_image" />
    <meta data-rh="true" name="twitter:title" content="${t}" />
    <meta data-rh="true" name="twitter:description" content="${d}" />
    <meta data-rh="true" name="twitter:image" content="${img}" />`;
}

const distDir = process.env.PRERENDER_DIST_DIR || "dist";
const shellPath = join(distDir, "index.html");
if (!existsSync(shellPath)) {
  console.error("✗ dist/index.html introuvable. Lance 'vite build' d'abord.");
  process.exit(1);
}
let shell = readFileSync(shellPath, "utf8");

// On retire du shell les balises title/description/canonical/og/twitter existantes,
// pour les remplacer proprement par le bloc propre à chaque page.
function stripHeadTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+(?:data-rh="true"\s+)?name="(description|robots)"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<meta\s+(?:data-rh="true"\s+)?property="og:[^"]*"[^>]*>\s*/gi, "")
    .replace(/<meta\s+(?:data-rh="true"\s+)?name="twitter:[^"]*"[^>]*>\s*/gi, "");
}

let count = 0;
for (const page of PAGES) {
  let html = stripHeadTags(shell);
  if (page.path !== "/") {
    html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "");
  }
  const block = headBlock(page);
  // Injecte le bloc juste après <head ...>
  html = html.replace(/(<head[^>]*>)/i, `$1\n${block}`);

  const outPath =
    page.path === "/"
      ? join(distDir, "index.html")
      : join(distDir, `${page.path.replace(/^\//, "")}.html`);

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, "utf8");
  count++;
  console.log(`✓ ${page.path.padEnd(34)} -> ${outPath}`);
}

console.log(`\n${count} pages pré-rendues (head statique injecté).`);
// Keep the React shell for direct unknown URLs, with an actual HTTP 404 on Netlify.
const notFound = stripHeadTags(shell)
  .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "")
  .replace(/(<head[^>]*>)/i, '$1\n<title>Page introuvable | Glenn Le Bourhis</title>\n<meta name="robots" content="noindex" />');
writeFileSync(join(distDir, "404.html"), notFound, "utf8");
const redirects = [
  "/prospective /ateliers-du-futur 301",
  "/prospective/ /ateliers-du-futur 301",
  ...PAGES.filter(page => page.path !== "/").flatMap(page => [
    `${page.path}/ ${page.path} 301!`,
    `${page.path} ${page.path}.html 200!`,
  ]),
  "/* /404.html 404",
];
writeFileSync(join(distDir, "_redirects"), redirects.join("\n") + "\n", "utf8");
