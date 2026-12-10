import { test, expect } from "bun:test";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

test("static page generation excludes unrelated FAQ and produces real 404 routing", () => {
  const dir = mkdtempSync(join(tmpdir(), "mojo-heads-"));
  try {
    writeFileSync(join(dir, "index.html"), readFileSync("index.html", "utf8"));
    execFileSync("node", ["scripts/prerender-heads.mjs"], { env: { ...process.env, PRERENDER_DIST_DIR: dir } });
    const home = readFileSync(join(dir, "index.html"), "utf8");
    const portfolio = readFileSync(join(dir, "offres/creation-identite-visuelle.html"), "utf8");
    const legal = readFileSync(join(dir, "mentions-legales.html"), "utf8");
    const redirects = readFileSync(join(dir, "_redirects"), "utf8");
    expect(home.includes('"@type": "FAQPage"')).toBe(true);
    expect(portfolio.includes('"@type": "FAQPage"')).toBe(false);
    expect(legal.includes('href="https://glenn.bzh/mentions-legales"')).toBe(true);
    expect(redirects.includes('/* /404.html 404')).toBe(true);
    expect(redirects.includes('/* /index.html 200')).toBe(false);
    expect(redirects.includes('/prospective /ateliers-du-futur 301')).toBe(true);
    // One canonical, description and og:image per page, marked for Helmet to replace.
    for (const html of [home, portfolio, legal]) {
      expect(html.match(/rel="canonical"/g).length).toBe(1);
      expect(html.match(/name="description"/g).length).toBe(1);
      expect(html.match(/property="og:image"/g).length).toBe(1);
      expect(html.includes("Terminé")).toBe(false);
    }
    // URLs without trailing slash are canonical; the slash variant redirects permanently.
    // These rules must stay non-forced: forced rewrites to .html loop back to the same URL on Netlify.
    expect(redirects.includes('/livre/ /livre 301')).toBe(true);
    expect(redirects.includes('/livre /livre.html 200')).toBe(true);
    expect(redirects.includes('/conferences/ /conferences 301')).toBe(true);
    expect(redirects.includes('/conferences /conferences.html 200')).toBe(true);
    expect(redirects.includes('301!')).toBe(false);
    expect(redirects.includes('200!')).toBe(false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});