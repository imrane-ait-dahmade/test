import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'e-Conciergerie',
  description: 'Service de conciergerie digitale pour particuliers et professionnels.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
