-- Personal assistant / companion app — MVP schema.
-- profiles, conversations, messages, and a Postgres-backed store for the
-- Claude Agent SDK's SessionStore interface (append/load).

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, split_part(new.email, '@', 1));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text,
  agent_session_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index conversations_user_id_idx on public.conversations (user_id);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create index messages_conversation_id_created_at_idx
  on public.messages (conversation_id, created_at);

-- Backs the Claude Agent SDK's SessionStore interface: one row per
-- transcript entry, ordered by id. See services/agent-backend/src/db/agentSessionStore.ts.
create table public.agent_session_store (
  id bigserial primary key,
  project_key text not null,
  session_id text not null,
  subpath text,
  entry_uuid text,
  entry jsonb not null,
  created_at timestamptz not null default now()
);

create index agent_session_store_lookup_idx
  on public.agent_session_store (project_key, session_id, subpath, id);

create unique index agent_session_store_dedup_idx
  on public.agent_session_store (project_key, session_id, subpath, entry_uuid)
  where entry_uuid is not null;

-- RLS: sane defaults for any future direct client access. The backend
-- writes exclusively via the service-role key, which bypasses RLS.
alter table public.profiles enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.agent_session_store enable row level security;

create policy "profiles: select own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles: update own" on public.profiles
  for update using (auth.uid() = id);

create policy "conversations: select own" on public.conversations
  for select using (auth.uid() = user_id);
create policy "conversations: insert own" on public.conversations
  for insert with check (auth.uid() = user_id);
create policy "conversations: update own" on public.conversations
  for update using (auth.uid() = user_id);

create policy "messages: select own" on public.messages
  for select using (
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  );
create policy "messages: insert own" on public.messages
  for insert with check (
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  );

-- No policies on agent_session_store: only the service role (which
-- bypasses RLS) is meant to touch it.
