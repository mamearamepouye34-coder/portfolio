-- =============================================================================
-- SCHEMA SUPABASE POUR LE PORTFOLIO DE MAME ARAME POUYE
-- Exécutez ce script dans Supabase > SQL Editor > New query
-- =============================================================================

-- 1. Table des paramètres généraux (profil, thème, polices, contact)
create table if not exists public.portfolio_settings (
  id text primary key default 'default',
  first_name text not null default 'Mame Arame',
  last_name text not null default 'Pouye',
  role_label text not null default 'Assistante digitale en formation',
  hero_headline text not null default 'Assistante digitale en formation, passionnée par le design graphique, le digital et la création d''expériences visuelles.',
  marquee_words jsonb not null default '["DESIGN GRAPHIQUE", "DIGITAL DESIGN", "CRÉATIVITÉ", "UI/UX"]'::jsonb,
  about_statement text not null default 'Mon parcours a changé de direction, mais ma curiosité est restée intacte. Aujourd''hui, j''explore le design graphique et le digital pour transformer les idées en expériences visuelles.',
  bio_paragraphs jsonb not null default '["Derrière chaque création, il y a une idée, une intention et une histoire à raconter.", "Passionnée par l''univers du digital et de la création visuelle, j''explore les possibilités du design graphique et des outils numériques pour donner vie aux idées et concevoir des univers visuels singuliers.", "J''aime expérimenter, jouer avec les formes, les couleurs et la typographie, tout en recherchant l''équilibre entre esthétique, cohérence et créativité.", "À travers mes projets, je continue d''affirmer mon identité créative et de développer ma vision du design."]'::jsonb,
  portrait_image text not null default '/images/portrait.jpg',
  portrait_caption text not null default 'Mame Arame Pouye',
  cv_url text not null default '',
  cv_label text not null default 'Télécharger mon CV',
  statement_quote text not null default 'Je transforme les idées en expériences visuelles.',
  contact_headline text not null default 'Un projet en tête ? Parlons-en.',
  contact_email text not null default 'mamearamepouye34@gmail.com',
  contact_cta_label text not null default 'Envoyer un message',
  socials jsonb not null default '[{"label":"LinkedIn","url":"https://www.linkedin.com/"},{"label":"Behance","url":"https://www.behance.net/"},{"label":"Instagram","url":"https://www.instagram.com/"}]'::jsonb,
  font_heading text not null default 'Poppins',
  font_body text not null default 'Poppins',
  palette_id text not null default 'creme-editoriale',
  color_bg text not null default '#F3F3E9',
  color_fg text not null default '#111111',
  color_accent text not null default '#D92D20',
  updated_at timestamptz not null default now()
);

-- 2. Table des projets sélectionnés
create table if not exists public.portfolio_projects (
  id text primary key,
  sort_order integer not null default 0,
  title text not null,
  category text not null,
  short_description text not null default '',
  image text not null default '',
  aspect text not null default 'landscape' check (aspect in ('landscape', 'portrait', 'square')),
  gallery jsonb not null default '["", ""]'::jsonb,
  editorial_note text not null default '',
  context text not null default '',
  deliverables jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Table des compétences / expertises
create table if not exists public.portfolio_expertises (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  title text not null,
  tag text not null default '',
  created_at timestamptz not null default now()
);

-- =============================================================================
-- DONNÉES INITIALES PAR DÉFAUT (sans écraser vos modifications futures)
-- =============================================================================

insert into public.portfolio_settings (id)
values ('default')
on conflict (id) do nothing;

insert into public.portfolio_projects (id, sort_order, title, category, short_description, image, aspect, gallery, editorial_note, context, deliverables)
values
  (
    'pharma-plus',
    1,
    'Pharma+',
    'Identité visuelle & Projet digital',
    'Identité visuelle et projet digital dans le domaine de la santé.',
    '/images/pharma-plus/brand-guideline.jpg',
    'landscape',
    '["/images/pharma-plus/abribus.jpg", "/images/pharma-plus/carrousel.png", "/images/pharma-plus/flyer.jpg", "/images/pharma-plus/cartes-visite.png", "/images/pharma-plus/logo.png", "/images/pharma-plus/logo-horizontal.png"]'::jsonb,
    'Création de l''identité visuelle complète de Pharma+ : conception du logotype croix et géolocalisation, planche Brand Guideline, cartes de visite, flyer promotionnel et affichage abribus.',
    'Domaine de la santé — Application & Identité',
    '["Identité visuelle & Logo", "Brand Guideline", "Abribus & Flyer", "Cartes de visite"]'::jsonb
  ),
  (
    'lolli',
    2,
    'Lolli',
    'Projet collectif & Innovation',
    'Projet collectif autour de l''innovation, de la donnée et de la technologie.',
    '/images/lolli/identite-globale.jpg',
    'portrait',
    '["/images/lolli/rollup.jpg", "/images/lolli/panneau.jpg", "/images/lolli/cartes-visite.jpg"]'::jsonb,
    'Projet collectif Lolli — « Transformer la donnée en action ». Conception de l''identité visuelle et de ses supports de communication : papeterie corporate, cartes de visite, kakémono roll-up et affichage grand format.',
    'Projet de groupe — Innovation & Technologie',
    '["Travail collectif", "Identité visuelle", "Papeterie & Cartes de visite", "Roll-up & Affichage"]'::jsonb
  ),
  (
    'fruvita',
    3,
    'Fruvita',
    'Identité visuelle & Supports de communication',
    'Identité visuelle complète d''une marque de jus naturels.',
    '/images/fruvita/flyer.jpg',
    'portrait',
    '["/images/fruvita/logo.jpg", "/images/fruvita/billboard.jpg", "/images/fruvita/depliant.jpg", "/images/fruvita/carrousel.png", "/images/fruvita/totem.jpg", "/images/fruvita/flyer-presentation.jpg"]'::jsonb,
    'Création de l''identité visuelle complète de Fruvita : conception du logotype, déclinaisons print (flyer, dépliant triptyque), affichage grand format (panneau urbain et totem) ainsi que carrousel social media.',
    'Marque de jus naturels',
    '["Logo & Identité visuelle", "Affichage & Totem", "Flyer & Dépliant", "Carrousel Instagram"]'::jsonb
  ),
  (
    'mon-jewelry',
    4,
    'Mon Jewelry',
    'Identité visuelle',
    'Projet de création d''identité visuelle pour une marque de bijoux.',
    '/images/jewelry/collection.jpg',
    'landscape',
    '["/images/jewelry/logo.png"]'::jsonb,
    'Création de l''identité visuelle Mon Jewelry : conception du logotype or et noir avec couronne géométrique et mise en page éditoriale de l''affiche de présentation de collection.',
    'Création de marque — Bijouterie',
    '["Identité visuelle", "Logotype", "Affiche collection"]'::jsonb
  )
on conflict (id) do nothing;

insert into public.portfolio_expertises (sort_order, title, tag)
select v.sort_order, v.title, v.tag
from (
  values
    (1, 'Design graphique', 'Éditorial & Print'),
    (2, 'UI/UX Design', 'Interfaces & Parcours'),
    (3, 'Création digitale', 'Expériences Web'),
    (4, 'Identité visuelle', 'Direction Artistique'),
    (5, 'Création de contenus', 'Storytelling Visuel')
) as v(sort_order, title, tag)
where not exists (select 1 from public.portfolio_expertises);

-- =============================================================================
-- SÉCURITÉ RLS (Row Level Security)
-- Lecture publique du portfolio / Écriture réservée à l'administrateur connecté
-- =============================================================================

alter table public.portfolio_settings enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_expertises enable row level security;

-- Droits d'accès SQL pour les rôles Supabase (anon = visiteurs, authenticated = admin)
grant usage on schema public to anon, authenticated;
grant select on public.portfolio_settings, public.portfolio_projects, public.portfolio_expertises to anon;
grant all on public.portfolio_settings, public.portfolio_projects, public.portfolio_expertises to authenticated;

-- Lecture publique
drop policy if exists "Lecture publique settings" on public.portfolio_settings;
create policy "Lecture publique settings"
  on public.portfolio_settings for select
  using (true);

drop policy if exists "Lecture publique projects" on public.portfolio_projects;
create policy "Lecture publique projects"
  on public.portfolio_projects for select
  using (true);

drop policy if exists "Lecture publique expertises" on public.portfolio_expertises;
create policy "Lecture publique expertises"
  on public.portfolio_expertises for select
  using (true);

-- Écriture authentifiée uniquement
drop policy if exists "Admin écriture settings" on public.portfolio_settings;
create policy "Admin écriture settings"
  on public.portfolio_settings for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin écriture projects" on public.portfolio_projects;
create policy "Admin écriture projects"
  on public.portfolio_projects for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin écriture expertises" on public.portfolio_expertises;
create policy "Admin écriture expertises"
  on public.portfolio_expertises for all
  to authenticated
  using (true)
  with check (true);

-- =============================================================================
-- STOCKAGE MÉDIA (Portrait & visuels des projets)
-- =============================================================================

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Lecture publique médias" on storage.objects;
create policy "Lecture publique médias"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

drop policy if exists "Upload admin médias" on storage.objects;
create policy "Upload admin médias"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-media');

drop policy if exists "Modification admin médias" on storage.objects;
create policy "Modification admin médias"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Suppression admin médias" on storage.objects;
create policy "Suppression admin médias"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-media');
