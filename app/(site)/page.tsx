import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import { getPortfolioName } from '@/lib/settings';

export const metadata: Metadata = { title: 'Home' };

export default async function HomePage() {
  const name = await getPortfolioName();
  return <Hero name={name} />;
}
