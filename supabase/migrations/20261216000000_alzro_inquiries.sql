begin;
create table public.alzro_inquiries (
  id uuid primary key,
  created_at timestamptz not null default now(),
  product text not null,
  email text not null,
  company text not null,
  details jsonb not null,
  notification text not null default 'pending' check (notification in ('pending','accepted','failed')),
  notification_code integer,
  follow_up text not null default 'new'
);
alter table public.alzro_inquiries enable row level security;
revoke all on public.alzro_inquiries from public, anon, authenticated;
grant select, insert, update on public.alzro_inquiries to service_role;
create index alzro_inquiries_recent on public.alzro_inquiries(created_at desc);
commit;
