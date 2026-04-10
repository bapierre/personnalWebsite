# SEO Optimization — Design Spec

**Date:** 2026-04-10
**Goal:** Drive organic traffic to vanpelt.io by establishing Baptiste Pierre (Vanpelt) as a findable personal brand, surfacing his apps, and signalling availability for remote IT freelancing.

---

## Scope

Technical SEO only — no visual changes, no new pages. Three deliverables:

1. Metadata overhaul in `src/app/layout.tsx`
2. JSON-LD structured data injected into `<head>`
3. Static `public/sitemap.xml` and `public/robots.txt`

---

## 1. Metadata (`src/app/layout.tsx`)

### Title
```
Baptiste Pierre (Vanpelt) · Remote IT Freelancer & Entrepreneur
```

### Description
```
Baptiste Pierre, aka Vanpelt — remote IT freelancer, software engineer and indie entrepreneur building MarketiStats, TravelMaxing and ContextBoard Studio. Available for freelance projects worldwide.
```

### Keywords
```
Vanpelt, Baptiste Pierre, remote IT freelancer, software engineer Belgium,
indie hacker, entrepreneur, MarketiStats, TravelMaxing, ContextBoard Studio,
digital nomad, SaaS founder, freelance developer
```

### Open Graph
| Property | Value |
|---|---|
| `og:type` | `website` |
| `og:url` | `https://vanpelt.io` |
| `og:title` | same as title |
| `og:description` | same as description |
| `og:image` | `https://vanpelt.io/assets/logo.png` |

### Twitter Card
| Property | Value |
|---|---|
| `twitter:card` | `summary_large_image` |
| `twitter:creator` | `@VanpeltVentures` |
| `twitter:title` | same as title |
| `twitter:description` | same as description |
| `twitter:image` | `https://vanpelt.io/assets/logo.png` |

### Canonical
```
https://vanpelt.io
```

---

## 2. JSON-LD Structured Data

Injected via a `JsonLd` component rendered inside `<head>` in `layout.tsx`. Two schemas:

### Person
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Baptiste Pierre",
  "alternateName": "Vanpelt",
  "url": "https://vanpelt.io",
  "jobTitle": "Remote IT Freelancer & Software Engineer",
  "sameAs": [
    "https://x.com/VanpeltVentures",
    "https://instagram.com/vanpeltventures",
    "https://youtube.com/@vanpeltventures",
    "https://www.linkedin.com/in/baptiste-pierre-professional-it/",
    "https://github.com/bapierre",
    "https://marketistats.com",
    "https://travelmaxing.app",
    "https://contextboard.studio"
  ]
}
```

### WebSite
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Vanpelt",
  "url": "https://vanpelt.io"
}
```

Both schemas are rendered as a single `<script type="application/ld+json">` array in `<head>`.

Implementation: create `src/components/JsonLd.tsx` — a minimal server component that renders the script tag. Import and render it in `layout.tsx`.

---

## 3. Static Files

### `public/robots.txt`
```
User-agent: *
Allow: /

Sitemap: https://vanpelt.io/sitemap.xml
```

### `public/sitemap.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://vanpelt.io/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

---

## Files Changed

| File | Action |
|---|---|
| `src/app/layout.tsx` | Update metadata, add JsonLd component |
| `src/components/JsonLd.tsx` | Create — renders JSON-LD script tag |
| `public/robots.txt` | Create |
| `public/sitemap.xml` | Create |
