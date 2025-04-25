
import type {Metadata} from 'next';
import {Roboto, Lobster} from 'next/font/google';
import './globals.css';
import TopNavbar from '@/components/TopNavbar';

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const lobster = Lobster({
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PortfolioFlix',
  description: 'A portfolio website inspired by Netflix.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.className}>
      <body className="bg-background text-foreground antialiased">
        <TopNavbar lobster={lobster.className} />
        {children}
      </body>
    </html>
  );
}

