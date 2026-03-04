import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/constants'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'New Scenaric Travels - Premium Tour, Travel & Transport Services',
  description: 'Experience world-class travel services with New Scenaric Travels. We offer domestic & international tours, car rental, corporate travel, airport transfers, and customized travel packages.',
  keywords: 'travel agency, tours, car rental, corporate travel, airport transfers, domestic tours, international tours, transport services',
  openGraph: {
    title: 'New Scenaric Travels - Premium Tour, Travel & Transport Services',
    description: 'Experience world-class travel services with New Scenaric Travels',
    type: 'website',
    url: SITE_URL,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

