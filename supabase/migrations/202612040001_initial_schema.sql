-- SOPHIA initial schema — migration 0001
-- PostgreSQL / Supabase. All user-owned records are scoped to auth.uid().

create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.palaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  description text not null default '',
  reference_image_path text,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, owner_id)
);

create index palaces_owner_updated_idx
  on public.palaces(owner_id, updated_at desc);

create table public.palace_zones (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  palace_id uuid not null,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  description text not null default '',
  position integer not null check (position >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, owner_id),
  unique (palace_id, position),
  foreign key (palace_id, owner_id)
    references public.palaces(id, owner_id) on delete cascade
);

create index palace_zones_owner_palace_idx
  on public.palace_zones(owner_id, palace_id, position);

create table public.loci (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  zone_id uuid not null,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  description text not null default '',
  position integer not null check (position >= 0),
  reference_x numeric(6,5) check (reference_x between 0 and 1),
  reference_y numeric(6,5) check (reference_y between 0 and 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, owner_id),
  unique (zone_id, position),
  foreign key (zone_id, owner_id)
    references public.palace_zones(id, owner_id) on delete cascade
);

create index loci_owner_zone_idx
  on public.loci(owner_id, zone_id, position);

create table public.memory_items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  prompt text not null check (char_length(btrim(prompt)) between 1 and 2000),
  answer text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, owner_id)
);

create index memory_items_owner_updated_idx
  on public.memory_items(owner_id, updated_at desc);

create table public.locus_placements (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  locus_id uuid not null,
  memory_item_id uuid not null,
  position integer not null default 0 check (position >= 0),
  created_at timestamptz not null default now(),
  unique (locus_id, memory_item_id),
  foreign key (locus_id, owner_id)
    references public.loci(id, owner_id) on delete cascade,
  foreign key (memory_item_id, owner_id)
    references public.memory_items(id, owner_id) on delete cascade
);

create index locus_placements_owner_locus_idx
  on public.locus_placements(owner_id, locus_id, position);

-- Profile records are created from the trusted auth.users trigger context.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RLS: authenticated users can only access rows they own.
alter table public.profiles enable row level security;
alter table public.palaces enable row level security;
alter table public.palace_zones enable row level security;
alter table public.loci enable row level security;
alter table public.memory_items enable row level security;
alter table public.locus_placements enable row level security;

create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "palaces_select_own" on public.palaces
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "palaces_insert_own" on public.palaces
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "palaces_update_own" on public.palaces
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "palaces_delete_own" on public.palaces
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "palace_zones_select_own" on public.palace_zones
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "palace_zones_insert_own" on public.palace_zones
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.palaces p
      where p.id = palace_id and p.owner_id = (select auth.uid())
    )
  );
create policy "palace_zones_update_own" on public.palace_zones
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.palaces p
      where p.id = palace_id and p.owner_id = (select auth.uid())
    )
  );
create policy "palace_zones_delete_own" on public.palace_zones
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "loci_select_own" on public.loci
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "loci_insert_own" on public.loci
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.palace_zones z
      where z.id = zone_id and z.owner_id = (select auth.uid())
    )
  );
create policy "loci_update_own" on public.loci
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.palace_zones z
      where z.id = zone_id and z.owner_id = (select auth.uid())
    )
  );
create policy "loci_delete_own" on public.loci
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "memory_items_select_own" on public.memory_items
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "memory_items_insert_own" on public.memory_items
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "memory_items_update_own" on public.memory_items
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "memory_items_delete_own" on public.memory_items
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "placements_select_own" on public.locus_placements
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "placements_insert_own" on public.locus_placements
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.loci l
      where l.id = locus_id and l.owner_id = (select auth.uid())
    )
    and exists (
      select 1 from public.memory_items m
      where m.id = memory_item_id and m.owner_id = (select auth.uid())
    )
  );
create policy "placements_update_own" on public.locus_placements
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.loci l
      where l.id = locus_id and l.owner_id = (select auth.uid())
    )
    and exists (
      select 1 from public.memory_items m
      where m.id = memory_item_id and m.owner_id = (select auth.uid())
    )
  );
create policy "placements_delete_own" on public.locus_placements
  for delete to authenticated using (owner_id = (select auth.uid()));

-- Private storage bucket for reference images. No public object access.
insert into storage.buckets (id, name, public)
values ('sophia-private', 'sophia-private', false)
on conflict (id) do update set public = false;

create policy "sophia_storage_select_own" on storage.objects
  for select to authenticated using (
    bucket_id = 'sophia-private'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "sophia_storage_insert_own" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'sophia-private'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "sophia_storage_update_own" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'sophia-private'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'sophia-private'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "sophia_storage_delete_own" on storage.objects
  for delete to authenticated using (
    bucket_id = 'sophia-private'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
