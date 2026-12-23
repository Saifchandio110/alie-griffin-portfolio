'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero({ name }: { name: string }) {
  const reduce = useReducedMotion();
  return (
    <section className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl items-center px-5 py-20">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <div className="max-w-2xl">
          <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 text-xs font-semibold uppercase tracking-[.32em] text-red-400">
            Independent artist · Digital portfolio
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .65 }}
            className="font-display text-6xl font-semibold leading-[.98] tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            {name}<span className="text-red-600">.</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .12, duration: .65 }}
            className="mt-8 max-w-lg text-base leading-8 text-neutral-400 sm:text-lg"
          >
            A collection of original artwork, experiments, and visual ideas. Explore the work and get a closer look at the details behind each piece.
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .22, duration: .6 }} className="mt-10 flex flex-wrap gap-3">
            <Link href="/gallery" className="btn-primary">Explore the gallery <span aria-hidden="true" className="ml-2">↗</span></Link>
            <Link href="/about" className="btn-ghost">About the artist</Link>
          </motion.div>
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: .96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: .12, duration: .8 }}
          aria-hidden="true"
          className="relative mx-auto aspect-[4/5] w-full max-w-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#111] p-5 shadow-[0_30px_100px_-45px_rgba(160,20,35,.5)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_28%,rgba(145,24,36,.35),transparent_48%),linear-gradient(145deg,#1b1b1b,#090909_65%)]" />
          <div className="absolute -right-12 top-10 h-64 w-64 rounded-full border border-red-900/50" />
          <div className="absolute -right-2 top-20 h-48 w-48 rounded-full border border-red-800/40" />
          <div className="absolute bottom-8 left-8 right-8 border-l-2 border-red-700 pl-5">
            <p className="text-[10px] uppercase tracking-[.35em] text-neutral-500">Selected works</p>
            <p className="mt-2 font-display text-3xl text-white sm:text-4xl">Art in focus<span className="text-red-600">.</span></p>
            <p className="mt-2 text-sm text-neutral-500">Ideas, imagination, and craft.</p>
          </div>
          <div className="absolute left-8 top-8 flex items-center gap-2 text-[10px] uppercase tracking-[.25em] text-neutral-500"><span className="h-1.5 w-1.5 rounded-full bg-red-600 shadow-[0_0_12px_#b91c1c]" /> Portfolio / 01</div>
        </motion.div>
      </div>
    </section>
  );
}
