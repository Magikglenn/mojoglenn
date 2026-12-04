# Architecture rules

- Resolve Lovable asset-pointer URLs against the published Lovable origin in both page media and prerendered social metadata; the custom domain is hosted on Netlify and does not serve `/__l5e/assets-v1/`.
- Use the shared YouTubeThumbnail component and portfolioVideos list for portfolio videos on the homepage and portfolio page; load privacy-enhanced embeds only after a click to avoid loading six players upfront.