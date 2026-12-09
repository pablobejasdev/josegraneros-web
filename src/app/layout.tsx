import type { Metadata, Viewport } from 'next';
import { Fredoka, Lora, Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const fuenteSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--fuente-sans',
  display: 'swap',
});

const fuenteSerif = Lora({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--fuente-serif',
  display: 'swap',
});

const fuenteFestiva = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--fuente-festiva',
  display: 'swap',
});

const fuenteManuscrita = localFont({
  src: '../assets/fonts/Scriptorama.ttf',
  variable: '--fuente-manuscrita',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Jose Graneros · Delegado Comunal · El Manantial',
  description:
    'Sitio oficial de Jose Graneros, candidato a Delegado Comunal de El Manantial. Quién soy, obras y propuestas, medios, contacto vecinal y Gran Sorteo Navideño.',
  icons: {
    icon: '/images/logo-graneros.png',
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

/**
 * Layout raíz del sitio web institucional de Jose Graneros.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="es-AR"
      className={`${fuenteSans.variable} ${fuenteSerif.variable} ${fuenteFestiva.variable} ${fuenteManuscrita.variable}`}
    >
      <body className="min-h-screen bg-neutro-fondo text-neutro-texto antialiased">
        {children}
      </body>
    </html>
  );
}
