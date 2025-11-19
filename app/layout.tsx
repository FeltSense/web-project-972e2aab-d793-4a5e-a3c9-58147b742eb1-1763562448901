import type { Metadata } from 'next'
import { Playfair_Display, Montserrat } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const montserrat = Montserrat({ 
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Élégance Boutique | Luxury Fashion & Style',
  description: 'Discover timeless elegance and sophisticated fashion curated for the modern connoisseur. Premium collections, personalized styling, and exclusive designs.',
  keywords: 'luxury fashion, designer clothing, elegant boutique, haute couture, premium style',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className={`${montserrat.className} antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  )
}
