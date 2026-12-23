'use client';

import { useEffect } from 'react';

/**
 * Deterrents only: browsers cannot reliably prevent screenshots, screen capture,
 * developer-tools access, or retrieval of public image URLs.
 */
export default function ArtworkProtection() {
  useEffect(() => {
    const block = (event: Event) => {
      if ((event.target as HTMLElement | null)?.closest('[data-artwork-protected]')) {
        event.preventDefault();
      }
    };
    document.addEventListener('contextmenu', block);
    document.addEventListener('dragstart', block);
    return () => {
      document.removeEventListener('contextmenu', block);
      document.removeEventListener('dragstart', block);
    };
  }, []);
  return null;
}
