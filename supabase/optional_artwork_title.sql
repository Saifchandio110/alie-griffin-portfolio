-- Make artwork titles optional for new uploads without changing existing rows.
-- Run this once in Supabase SQL Editor for an existing database.

begin;

alter table public.artworks
  alter column title set default '';

alter table public.artworks
  drop constraint if exists artworks_title_check;

alter table public.artworks
  add constraint artworks_title_check
  check (char_length(btrim(title)) <= 120);

commit;
