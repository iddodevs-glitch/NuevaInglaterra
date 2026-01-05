import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Bitter } from 'next/font/google'
import { LanguageProvider } from '@/contexts/LanguageContext'
import './globals.css'
import '@/styles/components.css'

const bitter = Bitter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bitter',
  display: 'swap',
})

const roobert = localFont({
  src: [
    {
      path: '../public/fonts/RoobertTRIAL-Regular-BF67243fd53fdf2.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/RoobertTRIAL-Medium-BF67243fd53e059.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/RoobertTRIAL-SemiBold-BF67243fd54213d.otf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/RoobertTRIAL-Bold-BF67243fd540abb.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-roobert',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nueva Inglaterra - Online Learning Platform',
  description: 'Learn new skills with our online courses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${roobert.variable} ${bitter.variable}`}>
      <body className={roobert.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}

