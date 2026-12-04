-- 2GETHER v1 core schema
-- profiles, categories, items, game_modes, rooms, matches, match_players, auction_lots
-- Apply via: Supabase Dashboard → SQL Editor → paste & run
-- or: supabase db push (when CLI is linked)

-- ---------------------------------------------------------------------------
-- Extensions
-- ---------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  avatar_url text,
  stats jsonb not null default '{"wins": 0, "losses": 0}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- categories / items (content packs)
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete cascade,
  name text not null,
  image_url text,
  attrs jsonb not null default '{}'::jsonb,
  rarity text not null default 'common'
    check (rarity in ('common', 'rare', 'legend')),
  created_at timestamptz not null default now()
);

create index if not exists items_category_id_idx on public.items (category_id);

-- ---------------------------------------------------------------------------
-- game_modes
-- ---------------------------------------------------------------------------
create table if not exists public.game_modes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- rooms
-- ---------------------------------------------------------------------------
create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  mode_id uuid not null references public.game_modes (id),
  category_id uuid not null references public.categories (id),
  status text not null default 'waiting'
    check (status in ('waiting', 'live', 'finished')),
  host_id uuid not null references public.profiles (id),
  guest_id uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  constraint rooms_code_len check (char_length(code) between 4 and 6)
);

create unique index if not exists rooms_code_active_uidx
  on public.rooms (code)
  where status in ('waiting', 'live');

create index if not exists rooms_host_id_idx on public.rooms (host_id);
create index if not exists rooms_guest_id_idx on public.rooms (guest_id);

-- ---------------------------------------------------------------------------
-- matches / match_players
-- ---------------------------------------------------------------------------
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms (id) on delete cascade,
  budget_start integer not null default 20,
  rounds_total integer not null default 5,
  state jsonb not null default '{}'::jsonb,
  winner_id uuid references public.profiles (id),
  finished_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists matches_room_id_idx on public.matches (room_id);

create table if not exists public.match_players (
  match_id uuid not null references public.matches (id) on delete cascade,
  user_id uuid not null references public.profiles (id),
  budget_left integer not null,
  roster jsonb not null default '[]'::jsonb,
  primary key (match_id, user_id)
);

create index if not exists match_players_user_id_idx on public.match_players (user_id);

-- ---------------------------------------------------------------------------
-- auction_lots (bid / lot state per round)
-- ---------------------------------------------------------------------------
create table if not exists public.auction_lots (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.matches (id) on delete cascade,
  item_id uuid not null references public.items (id),
  round_no integer not null,
  current_bid integer not null default 0,
  current_bidder_id uuid references public.profiles (id),
  ends_at timestamptz,
  status text not null default 'open'
    check (status in ('open', 'sold', 'passed')),
  created_at timestamptz not null default now(),
  unique (match_id, round_no)
);

create index if not exists auction_lots_match_id_idx on public.auction_lots (match_id);

-- ---------------------------------------------------------------------------
-- Auth → profile trigger
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data->>'display_name', ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'Player'
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- updated_at helper for profiles
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Helpers for RLS
-- ---------------------------------------------------------------------------
create or replace function public.is_room_participant(p_room_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.rooms r
    where r.id = p_room_id
      and (r.host_id = auth.uid() or r.guest_id = auth.uid())
  );
$$;

create or replace function public.is_match_participant(p_match_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.match_players mp
    where mp.match_id = p_match_id
      and mp.user_id = auth.uid()
  )
  or exists (
    select 1
    from public.matches m
    join public.rooms r on r.id = m.room_id
    where m.id = p_match_id
      and (r.host_id = auth.uid() or r.guest_id = auth.uid())
  );
$$;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.items enable row level security;
alter table public.game_modes enable row level security;
alter table public.rooms enable row level security;
alter table public.matches enable row level security;
alter table public.match_players enable row level security;
alter table public.auction_lots enable row level security;

-- profiles: own read/update
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (id = auth.uid());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- content: authenticated read; no client writes
drop policy if exists "categories_select_enabled" on public.categories;
create policy "categories_select_enabled"
  on public.categories for select
  to authenticated
  using (enabled = true);

drop policy if exists "items_select_authenticated" on public.items;
create policy "items_select_authenticated"
  on public.items for select
  to authenticated
  using (
    exists (
      select 1 from public.categories c
      where c.id = items.category_id and c.enabled = true
    )
  );

drop policy if exists "game_modes_select_authenticated" on public.game_modes;
create policy "game_modes_select_authenticated"
  on public.game_modes for select
  to authenticated
  using (true);

-- rooms: participants read; host creates; host/guest update (join path)
drop policy if exists "rooms_select_participants" on public.rooms;
create policy "rooms_select_participants"
  on public.rooms for select
  to authenticated
  using (host_id = auth.uid() or guest_id = auth.uid());

drop policy if exists "rooms_insert_as_host" on public.rooms;
create policy "rooms_insert_as_host"
  on public.rooms for insert
  to authenticated
  with check (host_id = auth.uid());

drop policy if exists "rooms_update_participants" on public.rooms;
create policy "rooms_update_participants"
  on public.rooms for update
  to authenticated
  using (host_id = auth.uid() or guest_id = auth.uid() or guest_id is null)
  with check (host_id = auth.uid() or guest_id = auth.uid());

-- matches / match_players: participants only
drop policy if exists "matches_select_participants" on public.matches;
create policy "matches_select_participants"
  on public.matches for select
  to authenticated
  using (public.is_room_participant(room_id));

drop policy if exists "matches_insert_participants" on public.matches;
create policy "matches_insert_participants"
  on public.matches for insert
  to authenticated
  with check (public.is_room_participant(room_id));

drop policy if exists "matches_update_participants" on public.matches;
create policy "matches_update_participants"
  on public.matches for update
  to authenticated
  using (public.is_room_participant(room_id))
  with check (public.is_room_participant(room_id));

drop policy if exists "match_players_select_participants" on public.match_players;
create policy "match_players_select_participants"
  on public.match_players for select
  to authenticated
  using (public.is_match_participant(match_id));

drop policy if exists "match_players_insert_self" on public.match_players;
create policy "match_players_insert_self"
  on public.match_players for insert
  to authenticated
  with check (user_id = auth.uid() and public.is_match_participant(match_id));

drop policy if exists "match_players_update_self" on public.match_players;
create policy "match_players_update_self"
  on public.match_players for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- auction_lots: participants read; authenticated write only (no anon)
-- Critical settle/bid validation moves to Edge Functions later.
drop policy if exists "auction_lots_select_participants" on public.auction_lots;
create policy "auction_lots_select_participants"
  on public.auction_lots for select
  to authenticated
  using (public.is_match_participant(match_id));

drop policy if exists "auction_lots_insert_authenticated" on public.auction_lots;
create policy "auction_lots_insert_authenticated"
  on public.auction_lots for insert
  to authenticated
  with check (public.is_match_participant(match_id));

drop policy if exists "auction_lots_update_authenticated" on public.auction_lots;
create policy "auction_lots_update_authenticated"
  on public.auction_lots for update
  to authenticated
  using (public.is_match_participant(match_id))
  with check (public.is_match_participant(match_id));

-- Grants (safeguard for future opt-in grants)
grant select, update on public.profiles to authenticated;
grant select on public.categories to authenticated;
grant select on public.items to authenticated;
grant select on public.game_modes to authenticated;
grant select, insert, update on public.rooms to authenticated;
grant select, insert, update on public.matches to authenticated;
grant select, insert, update on public.match_players to authenticated;
grant select, insert, update on public.auction_lots to authenticated;

-- ---------------------------------------------------------------------------
-- Seed: auction mode + football pack (tiny, fictional names)
-- ---------------------------------------------------------------------------
insert into public.game_modes (slug, config)
values (
  'auction',
  '{"budget_start": 20, "roster_target": 5, "round_seconds": 12}'::jsonb
)
on conflict (slug) do nothing;

insert into public.categories (slug, title, enabled)
values ('football', 'Futbol', true)
on conflict (slug) do nothing;

insert into public.items (category_id, name, image_url, attrs, rarity)
select c.id, v.name, null, v.attrs, v.rarity
from public.categories c
cross join (
  values
    ('Rafael Costa', '{"ovr": 92, "role": "ST", "country": "BR", "value": 180}'::jsonb, 'legend'),
    ('Leo Moretti', '{"ovr": 89, "role": "CM", "country": "IT", "value": 140}'::jsonb, 'rare'),
    ('Emir Yılmaz', '{"ovr": 87, "role": "GK", "country": "TR", "value": 110}'::jsonb, 'rare'),
    ('Noah Laurent', '{"ovr": 91, "role": "CB", "country": "FR", "value": 160}'::jsonb, 'legend'),
    ('Kai Richter', '{"ovr": 88, "role": "ST", "country": "DE", "value": 130}'::jsonb, 'rare'),
    ('Diego Silva', '{"ovr": 94, "role": "CM", "country": "PT", "value": 200}'::jsonb, 'legend')
) as v(name, attrs, rarity)
where c.slug = 'football'
  and not exists (
    select 1 from public.items i
    where i.category_id = c.id and i.name = v.name
  );
