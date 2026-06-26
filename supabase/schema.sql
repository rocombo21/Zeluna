-- Execute no SQL Editor do painel do Supabase (Database > SQL Editor)

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  preferred_name text,
  checkin_time time,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ATENÇÃO: substitui a tabela checkins anterior (mood/checkin_date) pela
-- estrutura humor (1-5) + nota_opcional. Isso apaga check-ins já registrados.
drop table if exists public.checkins;

create table public.checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  humor smallint not null check (humor between 1 and 5),
  nota_opcional text,
  created_at timestamptz not null default now()
);

alter table public.checkins enable row level security;

create policy "Users can view own checkins"
  on public.checkins for select
  using (auth.uid() = user_id);

create policy "Users can insert own checkins"
  on public.checkins for insert
  with check (auth.uid() = user_id);

create policy "Users can update own checkins"
  on public.checkins for update
  using (auth.uid() = user_id);

create table if not exists public.microtask_completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  task_date date not null default current_date,
  created_at timestamptz not null default now(),
  unique (user_id, task_date)
);

alter table public.microtask_completions enable row level security;

create policy "Users can view own microtask completions"
  on public.microtask_completions for select
  using (auth.uid() = user_id);

create policy "Users can insert own microtask completions"
  on public.microtask_completions for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own microtask completions"
  on public.microtask_completions for delete
  using (auth.uid() = user_id);
