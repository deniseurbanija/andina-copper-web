import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://andinacopper.com'),
  title: {
    default: 'Andina Copper Corp | Exploring for Andean Copper Giants',
    template: '%s | Andina Copper Corp',
  },
  description:
    'Andina Copper Corporation is a South America-focused copper explorer with significant discoveries along the Andean porphyry belt in Argentina, Colombia, and Chile.',
  keywords: ['copper exploration', 'mining', 'South America', 'Andes', 'TSXV ANDC', 'porphyry deposits'],
  authors: [{ name: 'Andina Copper Corp' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://andinacopper.com',
    title: 'Andina Copper Corp',
    description: 'Exploring for the Next Generation of Andean Copper Giants',
    siteName: 'Andina Copper Corp',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Andina Copper Corp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Andina Copper Corp',
    description: 'Exploring for the Next Generation of Andean Copper Giants',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Corporation',
  name: 'Andina Copper Corporation',
  alternateName: 'Pampa Metals Corporation',
  url: 'https://andinacopper.com',
  logo: 'https://andinacopper.com/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-123-456-7890',
    contactType: 'Customer Service',
    email: 'info@andinacopper.com',
    areaServed: 'Worldwide',
    availableLanguage: ['English', 'Spanish'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
