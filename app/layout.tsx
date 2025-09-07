import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DeFi Yield Tracker - Premium Portfolio Management',
  description: 'Track your DeFi positions across multiple protocols with real-time analytics and yield optimization.',
  keywords: 'DeFi, yield farming, portfolio tracker, cryptocurrency, blockchain',
  authors: [{ name: 'DeFi Tracker Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0ea5e9',
  openGraph: {
    title: 'DeFi Yield Tracker',
    description: 'Premium DeFi portfolio management with glassmorphism UI',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DeFi Yield Tracker',
    description: 'Premium DeFi portfolio management with glassmorphism UI',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
