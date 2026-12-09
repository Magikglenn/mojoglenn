import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import seo from "@/lib/seo-pages.json";

type SeoPage = { path: string; title: string; description: string; noindex?: boolean; imageAsset?: string; ogType?: string };

const pointers = import.meta.glob<{ url: string }>("/src/assets/*.asset.json", { eager: true, import: "default" });
const LOVABLE_ORIGIN = "https://mojoglenn.lovable.app";

export function findSeoPage(pathname: string): SeoPage | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return (seo.pages as SeoPage[]).find(p => p.path === clean);
}

export function seoImage(page: SeoPage): string {
  const pointer = page.imageAsset ? pointers[`/${page.imageAsset}`] : undefined;
  return pointer ? new URL(pointer.url, LOVABLE_ORIGIN).href : seo.defaultImage;
}

/** Single source of truth for title, description, canonical and social tags (shared with scripts/prerender-heads.mjs). */
export function Seo() {
  const { pathname } = useLocation();
  const page = findSeoPage(pathname);
  if (!page) return null;
  const url = page.path === "/" ? `${seo.site}/` : `${seo.site}${page.path}`;
  const image = seoImage(page);
  return (
    <Helmet>
      <title>{page.title}</title>
      {page.noindex && <meta name="robots" content="noindex" />}
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={page.ogType || "website"} />
      <meta property="og:site_name" content="Glenn Le Bourhis — Mojo" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
