import Link from 'next/link';

export default function Hero({ name }: { name: string }) {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-9rem)] max-w-6xl flex-col px-5 pb-16 pt-12 sm:pt-20">
      <section className="flex flex-1 flex-col justify-center">
        <p className="mb-6 text-xs font-medium uppercase tracking-[.2em] text-neutral-500">
          Independent artist · Digital portfolio
        </p>
        <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-7xl lg:text-8xl">
          {name}<span className="text-red-600">.</span>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
          A place for illustration, character art and visual ideas. Take a look around.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Link href="/gallery" className="inline-flex items-center gap-3 border-b border-red-700 pb-2 text-sm font-medium text-white transition-colors hover:text-red-300">
            View all work <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/about" className="text-sm text-neutral-400 transition-colors hover:text-white">
            About the artist
          </Link>
        </div>
      </section>

      <div className="flex flex-col gap-2 border-t border-white/10 pt-5 text-[11px] uppercase tracking-[.16em] text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <span>Selected work & personal projects</span>
        <span>Explore the portfolio</span>
      </div>
    </div>
  );
}
