-- Add Mature Themes as an artwork category.
-- Safe to re-run; existing artwork records remain unchanged.
alter table public.artworks
  drop constraint if exists artworks_category_check;

alter table public.artworks
  add constraint artworks_category_check
  check (category in (
    'illustration', 'painting', 'character', 'sketch', 'other',
    'graphic_design',
    'headshot', 'furry_art', 'mature_themes', 'concept_art', 'digital_painting',
    'vector_art', 'pixel_art', 'fan_art', 'environment_art',
    'comic_art', 'typography_art',
    'gd_logo', 'gd_poster', 'gd_banner', 'gd_brand_identity',
    'gd_social_media', 'gd_packaging', 'gd_business_card',
    'gd_brochure_flyer', 'gd_ui', 'gd_thumbnail',
    'gd_advertisement', 'gd_typography', 'gd_editorial'
  ));
