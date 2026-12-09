# Architecture rules

- Resolve Lovable asset-pointer URLs against the published Lovable origin in both page media and prerendered social metadata; the custom domain is hosted on Netlify and does not serve `/__l5e/assets-v1/`.
- Use the shared YouTubeThumbnail component and portfolioVideos list for portfolio videos on the homepage and portfolio page; load privacy-enhanced embeds only after a click to avoid loading six players upfront.
- RouteScroll owns page and hash scrolling; fixed navigation offsets are set globally so cross-page links never retain the previous page's scroll position.
- Validate contact submissions with matching Zod schemas in the browser and the deployed function, restrict recipients to registered templates, and only show success after confirmed queueing; this prevents bypasses and false success messages.
- Generate explicit Netlify rewrites for known routes and a 404 fallback during prerendering, keeping homepage-only structured data out of other routes; this preserves crawler accuracy without breaking client navigation.
- Keep active commercial terms in offerTerms and homepage FAQ data in home-faq.json for reuse and concrete regression tests.- Homepage testimonials come only from the Google Business Profile "Glenn Le Bourhis" via the google-reviews function (cached 1 h, 4–5★ only); the browser never calls Google directly.
