import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AfiaCloud — Next.js Template',
  description: 'Deployed with AfiaCloud Hosting',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
