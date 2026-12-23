'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
];

export default function SiteHeader({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#080808]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5">
        <Link href="/" className="font-display text-xl font-semibold tracking-wide text-white transition hover:text-red-400">
          {name}<span className="text-red-600">.</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return <Link key={link.href} href={link.href} aria-current={active ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm transition ${active ? 'bg-white/[.08] text-white' : 'text-neutral-400 hover:bg-white/[.05] hover:text-white'}`}>
              {link.label}
            </Link>;
          })}
        </nav>
        <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-neutral-300 md:hidden">
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
      </div>
      {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-white/[.07] px-5 pb-4 md:hidden">
        {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}
          className="block rounded-xl px-4 py-3 text-sm text-neutral-300 hover:bg-white/[.06] hover:text-white">{link.label}</Link>)}
      </nav>}
    </header>
  );
}
