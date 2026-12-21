import type { Viewport } from 'next';
import RootDocument from '@/components/RootDocument';

export const viewport: Viewport = {
  themeColor: '#1F1A16',
  width: 'device-width',
  initialScale: 1,
};

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
