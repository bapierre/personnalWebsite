import type { Metadata } from 'next'
import './globals.css'
import JsonLd from '@/components/JsonLd'

export const metadata: Metadata = {
  title: 'Baptiste Pierre (Vanpelt) · Remote IT Freelancer & Entrepreneur',
  description:
    'Baptiste Pierre, aka Vanpelt — remote IT freelancer, software engineer and indie entrepreneur building MarketiStats, TravelMaxing and Vanpelt Studio. Available for freelance projects worldwide.',
  keywords: [
    'Vanpelt',
    'Baptiste Pierre',
    'remote IT freelancer',
    'software engineer Belgium',
    'indie hacker',
    'entrepreneur',
    'MarketiStats',
    'TravelMaxing',
    'Vanpelt Studio',
    'Vanpelt Ventures',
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
      'Baptiste Pierre, aka Vanpelt — remote IT freelancer, software engineer and indie entrepreneur building MarketiStats, TravelMaxing and Vanpelt Studio. Available for freelance projects worldwide.',
    images: [{ url: 'https://vanpelt.io/assets/vanpeltVentures.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@VanpeltVentures',
    title: 'Baptiste Pierre (Vanpelt) · Remote IT Freelancer & Entrepreneur',
    description:
      'Baptiste Pierre, aka Vanpelt — remote IT freelancer, software engineer and indie entrepreneur building MarketiStats, TravelMaxing and Vanpelt Studio. Available for freelance projects worldwide.',
    images: ['https://vanpelt.io/assets/vanpeltVentures.png'],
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
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  )
}
