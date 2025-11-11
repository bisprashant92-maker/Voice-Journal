-- Create profiles table
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz default now()
);

-- Create entries table
create table public.entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text,
  created_at timestamptz default now(),
  duration_s int,
  stt_mode text check (stt_mode in ('local','server')),
  audio_url text
);

-- Create transcripts table
create table public.transcripts (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid references public.entries(id) on delete cascade,
  language text,
  text text,
  created_at timestamptz default now()
);

-- Create summaries table
create table public.summaries (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid references public.entries(id) on delete cascade,
  tldr text,
  bullets jsonb,
  actions jsonb,
  sentiment jsonb,
  tags text[],
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.entries enable row level security;
alter table public.transcripts enable row level security;
alter table public.summaries enable row level security;

-- Create policies for profiles
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Create policies for entries
create policy "Users can view their own entries"
  on public.entries for select
  using (auth.uid() = user_id);

create policy "Users can create their own entries"
  on public.entries for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own entries"
  on public.entries for update
  using (auth.uid() = user_id);

create policy "Users can delete their own entries"
  on public.entries for delete
  using (auth.uid() = user_id);

-- Create policies for transcripts
create policy "Users can view transcripts of their own entries"
  on public.transcripts for select
  using (
    auth.uid() = (
      select user_id from public.entries
      where id = entry_id
    )
  );

create policy "Users can create transcripts for their own entries"
  on public.transcripts for insert
  with check (
    auth.uid() = (
      select user_id from public.entries
      where id = entry_id
    )
  );

create policy "Users can update transcripts of their own entries"
  on public.transcripts for update
  using (
    auth.uid() = (
      select user_id from public.entries
      where id = entry_id
    )
  );

-- Create policies for summaries
create policy "Users can view summaries of their own entries"
  on public.summaries for select
  using (
    auth.uid() = (
      select user_id from public.entries
      where id = entry_id
    )
  );

create policy "Users can create summaries for their own entries"
  on public.summaries for insert
  with check (
    auth.uid() = (
      select user_id from public.entries
      where id = entry_id
    )
  );

create policy "Users can update summaries of their own entries"
  on public.summaries for update
  using (
    auth.uid() = (
      select user_id from public.entries
      where id = entry_id
    )
  );

-- Create storage buckets
insert into storage.buckets (id, name, public) values ('audio', 'audio', false);
insert into storage.buckets (id, name, public) values ('exports', 'exports', false);

-- Set up storage policies for audio bucket
create policy "Users can view their own audio files"
  on storage.objects for select
  using (
    bucket_id = 'audio' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can upload their own audio files"
  on storage.objects for insert
  with check (
    bucket_id = 'audio' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can update their own audio files"
  on storage.objects for update
  using (
    bucket_id = 'audio' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can delete their own audio files"
  on storage.objects for delete
  using (
    bucket_id = 'audio' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Set up storage policies for exports bucket
create policy "Users can view their own exports"
  on storage.objects for select
  using (
    bucket_id = 'exports' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can create their own exports"
  on storage.objects for insert
  with check (
    bucket_id = 'exports' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can update their own exports"
  on storage.objects for update
  using (
    bucket_id = 'exports' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can delete their own exports"
  on storage.objects for delete
  using (
    bucket_id = 'exports' and
    auth.uid()::text = (storage.foldername(name))[1]
  );