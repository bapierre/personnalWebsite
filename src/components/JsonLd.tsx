export default function JsonLd() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Baptiste Pierre',
      alternateName: 'Vanpelt',
      jobTitle: 'Remote IT Freelancer & Software Engineer',
      sameAs: [
        'https://x.com/VanpeltVentures',
        'https://instagram.com/vanpeltventures',
        'https://youtube.com/@vanpeltventures',
        'https://www.linkedin.com/in/baptiste-pierre-professional-it/',
        'https://github.com/bapierre',
        'https://vanpelt.studio',
        'https://vanpeltventures.org',
      ],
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
