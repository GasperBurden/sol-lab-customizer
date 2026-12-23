import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat } from 'next/font/google'

import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SOL Lab · Arma tu longboard a medida',
  description:
    'Configurador interactivo de longboards SOL Rideshop: elige tabla, trucks, ruedas, lija, acabado y risers, revisa la compatibilidad y el rendimiento en vivo, y arma tu setup completo.',
  applicationName: 'SOL Lab',
  icons: {
    icon: [{ url: '/sol-logo-solo.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'SOL Lab · Arma tu longboard a medida',
    description:
      'Elige cada pieza, mira tu longboard en vivo y revisa compatibilidad y rendimiento antes de sumar el setup completo al carrito.',
    locale: 'es_CL',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F3E0D7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-CL" className={`${montserrat.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
