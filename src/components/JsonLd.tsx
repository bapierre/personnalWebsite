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
        'https://vanpelt.studio',
        'https://vanpeltventures.org',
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
