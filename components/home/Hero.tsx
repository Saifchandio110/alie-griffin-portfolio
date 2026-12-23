import Image from 'next/image';
import Link from 'next/link';
import { categoryLabel, type PublicArtwork } from '@/lib/artwork';

export default function Hero({ name, artworks }: { name: string; artworks: PublicArtwork[] }) {
  const [featured, ...rest] = artworks;

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:pt-16">
      <section className="grid items-end gap-8 border-b border-white/10 pb-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[.2em] text-neutral-500">Portfolio</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl">
            {name}<span className="text-red-600">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-neutral-400 sm:text-lg">
            Illustration, character art and visual experiments.
          </p>
        </div>
        <Link href="/gallery" className="mb-1 inline-flex w-fit items-center gap-2 border-b border-red-700 pb-2 text-sm text-neutral-200 transition-colors hover:text-white">
          View all work <span aria-hidden="true">↗</span>
        </Link>
      </section>

      {featured ? (
        <section className="mt-8">
          <Link href="/gallery" className="group block">
            <div data-artwork-protected className="relative aspect-[5/4] overflow-hidden bg-[#141414] sm:aspect-[16/8]">
              <Image
                src={featured.image_url}
                alt={featured.title}
                fill
                priority
                draggable={false}
                sizes="(min-width: 1200px) 1152px, 100vw"
                className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-medium text-neutral-100">{featured.title}</h2>
              <span className="text-xs uppercase tracking-[.14em] text-neutral-500">{categoryLabel(featured.category)}</span>
            </div>
          </Link>
        </section>
      ) : (
        <section className="mt-8 border border-white/10 bg-[#111] px-6 py-12 sm:px-10">
          <p className="max-w-lg text-neutral-300">New work will appear here as it is added to the gallery.</p>
          <Link href="/gallery" className="mt-5 inline-block text-sm text-red-400 hover:text-red-300">Visit the gallery ↗</Link>
        </section>
      )}

      {rest.length > 0 && (
        <section className="mt-14">
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-xs font-medium uppercase tracking-[.2em] text-neutral-400">More work</h2>
            <span className="text-xs text-neutral-600">{String(rest.length).padStart(2, '0')} pieces</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
            {rest.slice(0, 3).map((artwork) => (
              <Link key={artwork.id} href="/gallery" className="group block">
                <div data-artwork-protected className="relative aspect-[4/5] overflow-hidden bg-[#141414]">
                  <Image
                    src={artwork.image_url}
                    alt={artwork.title}
                    fill
                    draggable={false}
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <h3 className="mt-3 truncate text-sm font-medium text-neutral-200 group-hover:text-white">{artwork.title}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[.13em] text-neutral-500">{categoryLabel(artwork.category)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm leading-6 text-neutral-500">A closer look at the work, process and ideas behind each piece.</p>
        <Link href="/about" className="w-fit text-sm text-neutral-200 transition-colors hover:text-red-400">About the artist ↗</Link>
      </section>
    </div>
  );
}
