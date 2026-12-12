create table if not exists callback_requests (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 100),
  phone text not null check (phone ~ '^([+])?[0-9]{7,15}$'),
  message text not null check (char_length(message) between 5 and 2000),
  rate_key text not null,
  created_at timestamptz not null default now(),
  called_at timestamptz
);

create index if not exists callback_requests_rate_idx on callback_requests (rate_key, created_at);

create table if not exists admin_login_limits (
  rate_key text primary key,
  attempts integer not null default 1,
  window_start timestamptz not null default now()
);
