import type { Metadata, Viewport } from 'next';
import RootDocument from '@/components/RootDocument';
import { baseMetadata } from '@/app/i18n/metadata';

export const metadata: Metadata = baseMetadata;

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f6fa' },
    { media: '(prefers-color-scheme: dark)', color: '#14151b' },
  ],
  colorScheme: 'light dark',
};

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument>{children}</RootDocument>;
}
