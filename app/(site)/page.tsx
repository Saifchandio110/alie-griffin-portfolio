import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import { getPortfolioName } from '@/lib/settings';
import { getPublishedArtworks } from '@/lib/artworks';

export const metadata: Metadata = { title: 'Home' };

export default async function HomePage() {
  const [name, result] = await Promise.all([
    getPortfolioName(),
    getPublishedArtworks(),
  ]);

  return <Hero name={name} artworks={result.status === 'ok' ? result.artworks : []} />;
}
