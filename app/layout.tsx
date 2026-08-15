import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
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
