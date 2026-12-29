import type { Metadata } from 'next'
import { Archivo } from 'next/font/google';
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
  description: 'Portfolio of Tom Buathier, computer science student at the University of Calais and fullstack web developer.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <LanguageProvider>
          <Header />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
