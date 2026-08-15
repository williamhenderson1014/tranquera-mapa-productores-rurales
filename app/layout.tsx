import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Poppins servida desde el repo, no desde Google. El build no toca la red.
const poppins = localFont({
  src: [
    { path: './fonts/Poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Poppins-600.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--fuente',
})

export const metadata: Metadata = {
  title: 'Tranquera · productores rurales en el mapa',
  description:
    'Los emprendimientos rurales de la zona en el celular del que pasa. Un mapa que solo muestra lo que sigue siendo cierto, y que sigue abierto cuando se corta la señal.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={poppins.variable}>
      <body>{children}</body>
    </html>
  )
}
