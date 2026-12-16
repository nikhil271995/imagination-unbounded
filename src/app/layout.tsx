import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { StudioShell } from '@/components/shell/StudioShell';

const display = localFont({
  src: [
    { path: './fonts/Yrsa-Light.ttf', weight: '300', style: 'normal' },
    { path: './fonts/Yrsa-LightItalic.ttf', weight: '300', style: 'italic' },
    { path: './fonts/Yrsa-Regular.ttf', weight: '400', style: 'normal' },
    { path: './fonts/Yrsa-Italic.ttf', weight: '400', style: 'italic' },
    { path: './fonts/Yrsa-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: './fonts/Yrsa-SemiBoldItalic.ttf', weight: '600', style: 'italic' }
  ],
  variable: '--font-display',
  display: 'swap'
});

const sans = localFont({
  src: './fonts/UbuntuSans.ttf',
  variable: '--font-sans',
  display: 'swap'
});

const mono = localFont({
  src: './fonts/UbuntuSansMono.ttf',
  variable: '--font-mono',
  display: 'swap'
});

export const metadata: Metadata = {
  title: {
    default: 'Imagination Unbounded — Neha · One-Stroke Botanical Atelier',
    template: '%s · Imagination Unbounded'
  },
  description:
    'One-stroke gouache botanical originals, flagship bridal & heirloom vessel commissions, intimate workshops, and brand collaborations by Neha.',
  openGraph: {
    title: 'Imagination Unbounded — Botanical Atelier by Neha',
    description:
      'Flagship bespoke commissions, collector gouache originals, and city workshops.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="bg-canvas font-sans text-forest antialiased">
        <StudioShell>{children}</StudioShell>
      </body>
    </html>
  );
}
