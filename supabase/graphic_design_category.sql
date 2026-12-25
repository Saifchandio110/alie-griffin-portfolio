-- Add Graphic Design as a distinct portfolio category.
-- Run once in Supabase SQL Editor. Existing artwork records remain unchanged.
alter table public.artworks
  drop constraint if exists artworks_category_check;

alter table public.artworks
  add constraint artworks_category_check
  check (category in ('illustration', 'painting', 'character', 'sketch', 'other', 'graphic_design'));
