import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hireright — Find your next dream job',
  description:
    'Browse thousands of open roles at fast-growing startups and established companies. Your next opportunity is one search away.',
  openGraph: {
    title: 'Hireright — Find your next dream job',
    description:
      'Browse thousands of open roles at fast-growing startups and established companies. Your next opportunity is one search away.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hireright — Find your next dream job',
    description:
      'Browse thousands of open roles at fast-growing startups and established companies. Your next opportunity is one search away.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
