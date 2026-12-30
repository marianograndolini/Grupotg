create table if not exists users (
  id uuid primary key,
  email text not null unique,
  first_name text,
  last_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists login_codes (
  id uuid primary key,
  email text not null,
  code_hash text not null,
  salt text not null,
  expires_at timestamptz not null,
  attempts integer not null default 0,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists login_codes_email_created_idx
  on login_codes (email, created_at desc);

create table if not exists sessions (
  id uuid primary key,
  user_id uuid not null references users (id),
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists sessions_user_id_idx on sessions (user_id);
