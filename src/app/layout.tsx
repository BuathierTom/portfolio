import type { Metadata } from 'next'
import { Archivo } from 'next/font/google';
import { AnchorScroll } from '@/components/AnchorScroll';
import { Header } from '@/layouts';
import { LanguageProvider } from '@/contexts/LanguageContext';
import '@/styles/index.scss';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
});

export const metadata: Metadata = {
  title: 'Tom Buathier',
  description: 'Portfolio of Tom Buathier, computer science student at the Université du Littoral Côte d\'Opale and fullstack web developer.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <LanguageProvider>
          <Header />
          {children}
          <AnchorScroll />
        </LanguageProvider>
      </body>
    </html>
  )
}
