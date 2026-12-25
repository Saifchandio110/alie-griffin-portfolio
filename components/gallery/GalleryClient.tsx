'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ARTWORK_CATEGORIES,
  GRAPHIC_DESIGN_CATEGORIES,
  type PublicArtwork,
} from '@/lib/artwork';
import ArtworkCard from '@/components/gallery/ArtworkCard';
import Lightbox from '@/components/gallery/Lightbox';

type GallerySection = 'artworks' | 'graphic-design';

export default function GalleryClient({ artworks }: { artworks: PublicArtwork[] }) {
  const reduce = useReducedMotion();
  const [section, setSection] = useState<GallerySection>('artworks');
  const [category, setCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const artworkItems = artworks.filter((art) => art.category !== 'graphic_design' && !art.category.startsWith('gd_'));
  const graphicDesignItems = artworks.filter((art) => art.category === 'graphic_design' || art.category.startsWith('gd_'));
  const sectionItems = section === 'artworks' ? artworkItems : graphicDesignItems;
  const categories = section === 'artworks' ? ARTWORK_CATEGORIES : GRAPHIC_DESIGN_CATEGORIES;
  const visible = category === 'all'
    ? sectionItems
    : sectionItems.filter((art) => art.category === category);

  function chooseSection(next: GallerySection) {
    setSection(next);
    setCategory('all');
    setOpenIndex(null);
  }

  function chooseCategory(next: string) {
    setCategory(next);
    setOpenIndex(null);
  }

  return (
    <div>
      <div role="tablist" aria-label="Portfolio sections" className="mb-7 flex flex-wrap gap-3 border-b border-white/10">
        {([
          { value: 'artworks', label: 'Artworks', count: artworkItems.length },
          { value: 'graphic-design', label: 'Graphic Design', count: graphicDesignItems.length },
        ] as const).map((item) => {
          const active = section === item.value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => chooseSection(item.value)}
              className={`relative -mb-px border-b-2 px-1 pb-4 text-sm font-semibold transition sm:text-base ${
                active
                  ? 'border-red-500 text-white'
                  : 'border-transparent text-white/50 hover:text-white/80'
              }`}
            >
              {item.label}
              <span className="ml-2 text-xs text-white/40">{item.count}</span>
            </button>
          );
        })}
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto pb-2" aria-label="Filter by category">
        <button
          type="button"
          aria-pressed={category === 'all'}
          onClick={() => chooseCategory('all')}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
            category === 'all'
              ? 'border-red-500 bg-red-500/15 text-white'
              : 'border-white/15 text-white/55 hover:border-white/30 hover:text-white'
          }`}
        >
          All
        </button>
        {categories.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={category === item.value}
            onClick={() => chooseCategory(item.value)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
              category === item.value
                ? 'border-red-500 bg-red-500/15 text-white'
                : 'border-white/15 text-white/55 hover:border-white/30 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={section + ':' + category}
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {visible.length > 0 ? (
            <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-5 md:gap-y-9">
              {visible.map((art, i) => (
                <ArtworkCard key={art.id} artwork={art} index={i} onOpen={() => setOpenIndex(i)} />
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
              <p className="font-display text-2xl text-white">
                {category !== 'all'
                  ? 'No projects in this category yet.'
                  : section === 'artworks' ? 'No artworks yet.' : 'No graphic design projects yet.'}
              </p>
              <p className="mt-2 text-sm text-white/50">
                {category !== 'all'
                  ? 'Choose another category to explore more work.'
                  : 'Published projects will appear here.'}
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {openIndex !== null && visible[openIndex] && (
        <Lightbox
          artworks={visible}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
