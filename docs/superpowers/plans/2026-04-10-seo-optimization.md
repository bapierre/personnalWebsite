# SEO Optimization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add technical SEO fundamentals to vanpelt.io — enriched metadata, Open Graph, Twitter Card, JSON-LD structured data, sitemap, and robots.txt.

**Architecture:** All changes are static — no new routes, no runtime logic. Metadata lives in `layout.tsx` (Next.js Metadata API). JSON-LD is injected via a minimal server component using a hardcoded object (no user input — safe to serialize). `sitemap.xml` and `robots.txt` are static files in `public/`.

**Tech Stack:** Next.js 13+ App Router, TypeScript, static export (`output: 'export'`)

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `src/app/layout.tsx` | Modify | Title, description, OG, Twitter Card, canonical, import JsonLd |
| `src/components/JsonLd.tsx` | Create | Renders script tag with Person + WebSite schemas |
| `public/robots.txt` | Create | Allow all crawlers, point to sitemap |
| `public/sitemap.xml` | Create | Single URL entry for https://vanpelt.io/ |

---

### Task 1: Create the JsonLd component

**Files:**
- Create: `src/components/JsonLd.tsx`

- [ ] **Step 1: Create `src/components/JsonLd.tsx`**

The schemas object is fully hardcoded — no user input reaches it, so serializing it to JSON is safe.

```tsx
export default function JsonLd() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Baptiste Pierre',
      alternateName: 'Vanpelt',
      url: 'https://vanpelt.io',
      jobTitle: 'Remote IT Freelancer & Software Engineer',
      sameAs: [
        'https://x.com/VanpeltVentures',
        'https://instagram.com/vanpeltventures',
        'https://youtube.com/@vanpeltventures',
        'https://www.linkedin.com/in/baptiste-pierre-professional-it/',
        'https://github.com/bapierre',
        'https://marketistats.com',
        'https://travelmaxing.app',
        'https://contextboard.studio',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Vanpelt',
      url: 'https://vanpelt.io',
    },
  ]

  // Safe: content is hardcoded — no user input, no XSS risk
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  )
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no output (no errors)

- [ ] **Step 3: Commit**

```bash
git add src/components/JsonLd.tsx
git commit -m "feat(seo): add JSON-LD structured data component"
```

---

### Task 2: Update metadata in layout.tsx

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
import type { Metadata } from 'next'
import './globals.css'
import JsonLd from '@/components/JsonLd'

export const metadata: Metadata = {
  title: 'Baptiste Pierre (Vanpelt) · Remote IT Freelancer & Entrepreneur',
  description:
    'Baptiste Pierre, aka Vanpelt — remote IT freelancer, software engineer and indie entrepreneur building MarketiStats, TravelMaxing and ContextBoard Studio. Available for freelance projects worldwide.',
  keywords: [
    'Vanpelt',
    'Baptiste Pierre',
    'remote IT freelancer',
    'software engineer Belgium',
    'indie hacker',
    'entrepreneur',
    'MarketiStats',
    'TravelMaxing',
    'ContextBoard Studio',
    'digital nomad',
    'SaaS founder',
    'freelance developer',
  ],
  authors: [{ name: 'Baptiste Pierre' }],
  metadataBase: new URL('https://vanpelt.io'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://vanpelt.io',
    title: 'Baptiste Pierre (Vanpelt) · Remote IT Freelancer & Entrepreneur',
    description:
      'Baptiste Pierre, aka Vanpelt — remote IT freelancer, software engineer and indie entrepreneur building MarketiStats, TravelMaxing and ContextBoard Studio. Available for freelance projects worldwide.',
    images: [{ url: '/assets/logo.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@VanpeltVentures',
    title: 'Baptiste Pierre (Vanpelt) · Remote IT Freelancer & Entrepreneur',
    description:
      'Baptiste Pierre, aka Vanpelt — remote IT freelancer, software engineer and indie entrepreneur building MarketiStats, TravelMaxing and ContextBoard Studio. Available for freelance projects worldwide.',
    images: ['/assets/logo.png'],
  },
  icons: {
    icon: '/assets/logo.png',
    shortcut: '/assets/logo.png',
    apple: '/assets/logo.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no output (no errors)

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat(seo): update metadata with OG, Twitter Card, canonical and keywords"
```

---

### Task 3: Create robots.txt

**Files:**
- Create: `public/robots.txt`

- [ ] **Step 1: Create `public/robots.txt` with this exact content**

```
User-agent: *
Allow: /

Sitemap: https://vanpelt.io/sitemap.xml
```

- [ ] **Step 2: Commit**

```bash
git add public/robots.txt
git commit -m "feat(seo): add robots.txt"
```

---

### Task 4: Create sitemap.xml

**Files:**
- Create: `public/sitemap.xml`

- [ ] **Step 1: Create `public/sitemap.xml` with this exact content**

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

- [ ] **Step 2: Commit**

```bash
git add public/sitemap.xml
git commit -m "feat(seo): add sitemap.xml"
```

---

### Task 5: Final verification

- [ ] **Step 1: Run a full build**

```bash
npx next build 2>&1
```

Expected: output ends with a success message and no errors

- [ ] **Step 2: Spot-check meta tags in the build output**

```bash
grep -i "vanpelt\|og:title\|twitter:card\|ld+json" out/index.html | head -20
```

Expected: lines containing the title, og:title, twitter:card meta tags, and the JSON-LD script tag

- [ ] **Step 3: Verify robots.txt and sitemap in the output**

```bash
cat out/robots.txt && echo "---" && cat out/sitemap.xml
```

Expected: both files present with the correct content from Tasks 3 and 4
