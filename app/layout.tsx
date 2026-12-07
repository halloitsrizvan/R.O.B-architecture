import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import './globals.css';
import '../components/site-header.css';

export const viewport: Viewport = { themeColor: '#232620' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" id="top">
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
