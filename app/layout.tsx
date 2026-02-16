import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Cursos App - Aprende a tu ritmo',
  description: 'Plataforma profesional de cursos online con contenido de calidad',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Navbar />
        <main className="container mx-auto px-4 md:px-6 lg:px-8">
          {children}
        </main>
        <footer className="bg-gray-900 text-gray-400 mt-20">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center">
              <p className="text-sm">
                © {new Date().getFullYear()} Cursos App. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
