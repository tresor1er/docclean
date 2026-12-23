create table if not exists public.user_documents (
  user_id uuid primary key references auth.users (id) on delete cascade,
  cv_state jsonb not null,
  plan_input jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.user_documents enable row level security;

grant select, insert, update on public.user_documents to authenticated;

create policy "Users can read their own documents"
  on public.user_documents
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can create their own documents"
  on public.user_documents
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own documents"
  on public.user_documents
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
