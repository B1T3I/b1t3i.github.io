import localFont from 'next/font/local'
import type { Metadata } from 'next'
import { siteUrl } from '@/lib/seo/site'
import './globals.css'
const anton = localFont({
  src: '../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2',
  weight: '400',
  variable: '--anton',
  display: 'swap',
})
const inter = localFont({
  src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--inter',
  display: 'swap',
})
const barlow = localFont({
  src: [
    { path: '../../public/fonts/barlow-condensed-latin-700-normal.woff2', weight: '700' },
    { path: '../../public/fonts/barlow-condensed-latin-800-normal.woff2', weight: '800' },
    { path: '../../public/fonts/barlow-condensed-latin-900-normal.woff2', weight: '900' },
  ],
  variable: '--barlow',
  preload: false,
  display: 'swap',
})
const title = 'CS Legacy — A História do Counter-Strike'
const description =
  'Reviva Majors, conheça as lendas do Counter-Strike e acompanhe a história do Brasil no CS 1.6, CS:GO e CS2.'
export const metadata: Metadata = {
  title: { default: title, template: '%s | CS Legacy' },
  description,
  metadataBase: siteUrl,
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'pt_BR',
    siteName: 'CS Legacy',
    ...(siteUrl ? { images: ['/images/banners/furia.webp'] } : {}),
  },
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={[anton.variable, barlow.variable, inter.variable].join(' ')}>
      <body>{children}</body>
    </html>
  )
}
