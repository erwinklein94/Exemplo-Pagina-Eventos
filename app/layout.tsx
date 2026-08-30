import type { Metadata } from 'next';
import './globals.css';
import { siteUrl } from '@/lib/event';

export const metadata: Metadata = {
  metadataBase: new URL('https://erwinklein94.github.io'),
  title: 'PULSO 2026 — Boas ideias precisam de encontros',
  description:
    'Exemplo de página de evento: criatividade, tecnologia e conexões em São Paulo. Conheça o PULSO 2026, um evento inteiramente fictício.',
  alternates: { canonical: siteUrl },
  robots: { index: false, follow: true },
  icons: { icon: `${siteUrl}icon.svg` },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'PULSO 2026 — Demonstração',
    title: 'PULSO 2026 — Boas ideias precisam de encontros',
    description:
      '14 de novembro · São Paulo. Explore um exemplo de página de evento com programação e inscrição demonstrativa.',
    images: [
      {
        url: `${siteUrl}og.png`,
        width: 1729,
        height: 910,
        alt: 'PULSO 2026. Boas ideias precisam de encontros. Evento fictício.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PULSO 2026 — Boas ideias precisam de encontros',
    description: 'Um evento fictício. Uma experiência real de design.',
    images: [`${siteUrl}og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
