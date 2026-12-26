# Technical SEO evidence checklist

Use only relevant checks for the target. Record the environment and exact URLs.

| Area | Evidence to inspect | Common false positive to avoid |
| --- | --- | --- |
| HTTP and redirects | Response status, redirect targets, hop count, HTTPS destination, canonical response URL | Treating one valid redirect as a defect without checking its destination |
| Crawl access | robots.txt rules, sitemap declarations, reachable internal links, route rules | A robots.txt `Disallow` controls crawling, not guaranteed deindexing. A blocked URL may still appear in results, and Google cannot read its page-level `noindex` or canonical while the URL is blocked. |
| Indexability | Meta robots in initial HTML and rendered DOM, X-Robots-Tag, status, canonical, Search Console evidence if authorized | If `noindex` is in the initial HTML, Google may skip rendering and JavaScript execution; do not assume client JavaScript can remove it. A sitemap entry is not proof of indexing. |
| Canonicals | Canonical target, response and rendered values, consistency with URL policy and internal links | Forcing every page to self-canonical when the site intentionally consolidates duplicates |
| Sitemap | XML well-formedness, index references, URL status, canonical parity, noindex conflicts, lastmod accuracy | Calling optional image or news coverage mandatory for every site |
| Metadata and sharing | Unique page title, useful description, H1, Open Graph/Twitter tags where used | Applying fixed character counts as ranking requirements |
| Rendering | Primary content, title, description, canonical, links, and structured data in response and rendered view | For JavaScript-injected canonicals, avoid conflicting or multiple canonical tags; Google recommends that the rendered canonical match the initial HTML canonical or that the initial HTML omit it. Do not call JavaScript a defect without rendering evidence. |
| Structured data | JSON syntax, schema type/property correctness, visible content match, current search feature eligibility | Promising rich results from syntactically valid JSON-LD |
| Mobile and performance | Mobile rendering and usability; link to field or lab data only when relevant to a search issue | Mixing field and lab data or declaring a ranking penalty from one lab score |
| International variants | Only when applicable: hreflang reciprocity, language/region targets, canonical compatibility | Recommending hreflang for a single-language site |

## Primary references

Use the latest applicable documentation for claims that can change:

- Google Search Central: https://developers.google.com/search/docs
- Google Search essentials: https://developers.google.com/search/docs/essentials
- Google canonicalization guidance: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google robots and indexing controls: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- Google JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Search Console URL Inspection: https://support.google.com/webmasters/answer/9012289
- Schema.org: https://schema.org/
- Google structured data search gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- Google structured data policies: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Google sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- web.dev Core Web Vitals: https://web.dev/articles/vitals

If a source is unavailable, say the check is unverified rather than guessing.
