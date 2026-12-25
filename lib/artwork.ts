export const ARTWORK_CATEGORIES = [
  { value: 'illustration', label: 'Illustration' },
  { value: 'character', label: 'Character Art' },
  { value: 'headshot', label: 'Headshot / Portrait' },
  { value: 'furry_art', label: 'Furry Art' },
  { value: 'mature_themes', label: 'Mature Themes' },
  { value: 'concept_art', label: 'Concept Art' },
  { value: 'painting', label: 'Painting' },
  { value: 'digital_painting', label: 'Digital Painting' },
  { value: 'vector_art', label: 'Vector Art' },
  { value: 'pixel_art', label: 'Pixel Art' },
  { value: 'sketch', label: 'Sketch' },
  { value: 'fan_art', label: 'Fan Art' },
  { value: 'environment_art', label: 'Environment Art' },
  { value: 'comic_art', label: 'Comic Art' },
  { value: 'typography_art', label: 'Typography Art' },
  { value: 'other', label: 'Other' },
] as const;

export const GRAPHIC_DESIGN_CATEGORIES = [
  { value: 'graphic_design', label: 'Graphic Design (General)' },
  { value: 'gd_logo', label: 'Logo Design' },
  { value: 'gd_poster', label: 'Poster Design' },
  { value: 'gd_banner', label: 'Banner Design' },
  { value: 'gd_brand_identity', label: 'Brand Identity' },
  { value: 'gd_social_media', label: 'Social Media Design' },
  { value: 'gd_packaging', label: 'Packaging Design' },
  { value: 'gd_business_card', label: 'Business Cards' },
  { value: 'gd_brochure_flyer', label: 'Brochure / Flyer' },
  { value: 'gd_ui', label: 'UI Design' },
  { value: 'gd_thumbnail', label: 'Thumbnail Design' },
  { value: 'gd_advertisement', label: 'Advertisement Design' },
  { value: 'gd_typography', label: 'Typography' },
  { value: 'gd_editorial', label: 'Editorial Design' },
] as const;

export const CATEGORIES = [...ARTWORK_CATEGORIES, ...GRAPHIC_DESIGN_CATEGORIES] as const;

export type CategoryValue = (typeof CATEGORIES)[number]['value'];

export const CATEGORY_VALUES: readonly string[] = CATEGORIES.map((c) => c.value);

export function categoryLabel(value: string): string {
  return CATEGORIES.find((c) => c.value === value)?.label ?? 'Other';
}

export type Artwork = {
  id: string;
  title: string;
  description: string;
  category: string;
  image_path: string;
  image_url: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type PublicArtwork = Pick<
  Artwork,
  'id' | 'title' | 'description' | 'category' | 'image_url' | 'created_at'
>;

export type ActionResult = { ok: true; warning?: string } | { ok: false; error: string };

export const TITLE_MAX = 120;
export const DESCRIPTION_MAX = 2000;
export const NAME_MAX = 60;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export const IMAGE_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

export const IMAGE_PATH_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp|avif)$/i;
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
