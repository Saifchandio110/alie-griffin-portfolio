'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useRef, type PointerEvent } from 'react';
import { categoryLabel, type PublicArtwork } from '@/lib/artwork';

export default function ArtworkCard({ artwork, index, onOpen }: { artwork: PublicArtwork; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  function onPointerMove(e: PointerEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--rx', `${((0.5 - py) * 5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * 6).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  }
  function onPointerLeave() {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  }

  return (
    <motion.li initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: .45, delay: (index % 3) * .05 }}>
      <button ref={ref} type="button" onClick={onOpen} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}
        aria-label={artwork.title ? `View ${artwork.title} full screen` : 'View artwork full screen'} className="block w-full text-left">
        <span data-artwork-protected className="tilt-card relative block aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-[#151515]">
          <Image src={artwork.image_url} alt="" fill draggable={false} sizes="(min-width: 768px) 360px, 50vw" className="pointer-events-none object-cover" />
          <span className="tilt-glare pointer-events-none absolute inset-0" aria-hidden="true" />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
        </span>
        <span className="mt-3 block px-1">
          {artwork.title && <span className="block truncate font-display text-lg font-semibold text-neutral-100">{artwork.title}</span>}
          <span className="mt-1 block text-xs uppercase tracking-[.14em] text-neutral-500">{categoryLabel(artwork.category)}</span>
        </span>
      </button>
    </motion.li>
  );
}
