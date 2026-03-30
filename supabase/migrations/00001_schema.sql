-- ============================================================
-- DataHub GH — Complete Database Schema
-- ============================================================
-- Run this in your Supabase SQL editor or as a migration.
-- ============================================================

-- ============================================================
-- 1. EXTENSIONS
-- ============================================================
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ============================================================
-- 2. CUSTOM TYPES
-- ============================================================
create type product_type     as enum ('DATA', 'AIRTIME');
create type tx_status        as enum ('INITIATED', 'PAID', 'PROCESSING', 'DELIVERED', 'FAILED', 'REVERSED');
create type payment_provider as enum ('MOOLRE', 'PAYSTACK', 'FLUTTERWAVE', 'WALLET');
create type wallet_entry_type as enum ('CREDIT', 'DEBIT');
create type ticket_status    as enum ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED');
create type commission_status as enum ('PENDING', 'PAID', 'CANCELLED');

-- ============================================================
-- 3. ROLES & PERMISSIONS (RBAC)
-- ============================================================
create table public.roles (
  id   uuid primary key default uuid_generate_v4(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table public.permissions (
  id  uuid primary key default uuid_generate_v4(),
  key text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table public.role_permissions (
  role_id       uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

-- ============================================================
-- 4. PROFILES (extends auth.users)
-- ============================================================
create table public.profiles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  phone      text,
  email      text,
  role_id    uuid references public.roles(id),
  is_active  boolean not null default true,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_profiles_role on public.profiles(role_id);
create index idx_profiles_phone on public.profiles(phone);

-- ============================================================
-- 5. NETWORKS & BUNDLES (Catalog)
-- ============================================================
create table public.networks (
  id        uuid primary key default uuid_generate_v4(),
  name      text not null,
  code      text not null unique,
  is_active boolean not null default true,
  logo_url  text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.bundles (
  id          uuid primary key default uuid_generate_v4(),
  network_id  uuid not null references public.networks(id) on delete cascade,
  name        text not null,
  size_mb     int not null,
  size_label  text not null,
  price       numeric(10,2) not null,
  cost        numeric(10,2) not null,
  validity    text not null default '30 days',
  is_active   boolean not null default true,
  sort_order  int not null default 0,
  tags        text[] not null default '{}',
  popular     boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index idx_bundles_network on public.bundles(network_id);
create index idx_bundles_active  on public.bundles(is_active) where is_active = true;

-- ============================================================
-- 6. TRANSACTIONS
-- ============================================================
create table public.transactions (
  id                 uuid primary key default uuid_generate_v4(),
  tx_ref             text not null unique,
  user_id            uuid references auth.users(id),
  phone              text not null,
  network_id         uuid not null references public.networks(id),
  product_type       product_type not null,
  bundle_id          uuid references public.bundles(id),
  amount             numeric(10,2) not null,
  cost               numeric(10,2) not null default 0,
  margin             numeric(10,2) not null default 0,
  status             tx_status not null default 'INITIATED',
  provider           payment_provider not null,
  provider_reference text,
  delivery_reference text,
  delivery_response  jsonb,
  notes              text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index idx_tx_user     on public.transactions(user_id);
create index idx_tx_status   on public.transactions(status);
create index idx_tx_phone    on public.transactions(phone);
create index idx_tx_ref      on public.transactions(tx_ref);
create index idx_tx_created  on public.transactions(created_at desc);

create table public.transaction_events (
  id             uuid primary key default uuid_generate_v4(),
  transaction_id uuid not null references public.transactions(id) on delete cascade,
  status         tx_status not null,
  message        text,
  created_at     timestamptz not null default now()
);

create index idx_tx_events_tx on public.transaction_events(transaction_id);

-- ============================================================
-- 7. WALLETS & LEDGER
-- ============================================================
create table public.wallets (
  user_id  uuid primary key references auth.users(id) on delete cascade,
  balance  numeric(12,2) not null default 0,
  updated_at timestamptz not null default now(),
  constraint wallet_balance_non_negative check (balance >= 0)
);

create table public.wallet_ledger (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  type       wallet_entry_type not null,
  amount     numeric(10,2) not null,
  ref        text not null,
  meta       jsonb default '{}',
  description text,
  balance_after numeric(12,2),
  created_at timestamptz not null default now()
);

create index idx_wl_user    on public.wallet_ledger(user_id);
create index idx_wl_created on public.wallet_ledger(created_at desc);

-- ============================================================
-- 8. REFERRALS & COMMISSIONS
-- ============================================================
create table public.referrals (
  id               uuid primary key default uuid_generate_v4(),
  referrer_user_id uuid not null references auth.users(id),
  referred_user_id uuid not null references auth.users(id),
  referral_code    text not null,
  created_at       timestamptz not null default now(),
  constraint unique_referral unique (referred_user_id)
);

create index idx_ref_referrer on public.referrals(referrer_user_id);

create table public.commissions (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references auth.users(id),
  amount     numeric(10,2) not null,
  status     commission_status not null default 'PENDING',
  period     text,
  tx_id      uuid references public.transactions(id),
  created_at timestamptz not null default now()
);

create index idx_comm_user on public.commissions(user_id);

-- ============================================================
-- 9. SUPPORT TICKETS
-- ============================================================
create table public.tickets (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id),
  subject     text not null,
  body        text not null,
  status      ticket_status not null default 'OPEN',
  assigned_to uuid references auth.users(id),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index idx_tickets_user   on public.tickets(user_id);
create index idx_tickets_status on public.tickets(status);

create table public.ticket_messages (
  id              uuid primary key default uuid_generate_v4(),
  ticket_id       uuid not null references public.tickets(id) on delete cascade,
  sender_user_id  uuid references auth.users(id),
  body            text not null,
  created_at      timestamptz not null default now()
);

create index idx_tmsg_ticket on public.ticket_messages(ticket_id);

-- ============================================================
-- 10. SAVED NUMBERS (Favourites)
-- ============================================================
create table public.saved_numbers (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  phone        text not null,
  label        text,
  network_code text not null,
  created_at   timestamptz not null default now(),
  constraint unique_saved_number unique (user_id, phone)
);

create index idx_saved_user on public.saved_numbers(user_id);

-- ============================================================
-- 11. SYSTEM: SITE SETTINGS
-- ============================================================
create table public.site_settings (
  id              uuid primary key default uuid_generate_v4(),
  brand_name      text not null default 'DataHub GH',
  tagline         text default 'Buy Data in Seconds — Delivered Instantly.',
  support_phone   text,
  support_email   text,
  whatsapp_number text,
  socials         jsonb default '{}',
  payment_config  jsonb default '{}',
  feature_flags   jsonb default '{"referrals": true, "scheduled_topups": false, "family_packs": false, "airtime": true}',
  sms_config      jsonb default '{}',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ============================================================
-- 12. WEBHOOK LOGS
-- ============================================================
create table public.webhook_logs (
  id          uuid primary key default uuid_generate_v4(),
  provider    text not null,
  event_type  text,
  payload     jsonb not null default '{}',
  verified    boolean not null default false,
  ip_address  text,
  created_at  timestamptz not null default now()
);

create index idx_wh_provider on public.webhook_logs(provider);
create index idx_wh_created  on public.webhook_logs(created_at desc);

-- ============================================================
-- 13. AUDIT LOGS
-- ============================================================
create table public.audit_logs (
  id            uuid primary key default uuid_generate_v4(),
  actor_user_id uuid references auth.users(id),
  action        text not null,
  table_name    text,
  record_id     text,
  before_data   jsonb,
  after_data    jsonb,
  ip_address    text,
  created_at    timestamptz not null default now()
);

create index idx_audit_actor   on public.audit_logs(actor_user_id);
create index idx_audit_table   on public.audit_logs(table_name);
create index idx_audit_created on public.audit_logs(created_at desc);

-- ============================================================
-- 14. FUNCTIONS: updated_at trigger
-- ============================================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql security definer;

-- Apply to tables with updated_at
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

create trigger set_bundles_updated_at
  before update on public.bundles
  for each row execute function public.handle_updated_at();

create trigger set_transactions_updated_at
  before update on public.transactions
  for each row execute function public.handle_updated_at();

create trigger set_wallets_updated_at
  before update on public.wallets
  for each row execute function public.handle_updated_at();

create trigger set_tickets_updated_at
  before update on public.tickets
  for each row execute function public.handle_updated_at();

create trigger set_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

-- ============================================================
-- 15. FUNCTION: Auto-create profile on signup
-- ============================================================
create or replace function public.handle_new_user()
returns trigger as $$
declare
  customer_role_id uuid;
begin
  select id into customer_role_id from public.roles where name = 'customer' limit 1;

  insert into public.profiles (user_id, full_name, phone, email, role_id)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', new.phone, ''),
    coalesce(new.email, ''),
    customer_role_id
  );

  insert into public.wallets (user_id, balance) values (new.id, 0);

  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- 16. FUNCTION: Auto-insert transaction event on status change
-- ============================================================
create or replace function public.handle_tx_status_change()
returns trigger as $$
begin
  if old.status is distinct from new.status then
    insert into public.transaction_events (transaction_id, status, message)
    values (new.id, new.status,
      case new.status
        when 'INITIATED'  then 'Transaction initiated'
        when 'PAID'       then 'Payment confirmed'
        when 'PROCESSING' then 'Data delivery in progress'
        when 'DELIVERED'   then 'Successfully delivered'
        when 'FAILED'     then 'Delivery failed'
        when 'REVERSED'   then 'Transaction reversed'
      end
    );
  end if;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_tx_status_change
  after update on public.transactions
  for each row execute function public.handle_tx_status_change();

-- Also insert the initial event on creation
create or replace function public.handle_tx_created()
returns trigger as $$
begin
  insert into public.transaction_events (transaction_id, status, message)
  values (new.id, new.status, 'Transaction initiated');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_tx_created
  after insert on public.transactions
  for each row execute function public.handle_tx_created();

-- ============================================================
-- 17. FUNCTION: Wallet debit with balance check
-- ============================================================
create or replace function public.wallet_debit(
  p_user_id uuid,
  p_amount  numeric,
  p_ref     text,
  p_description text default ''
)
returns numeric as $$
declare
  v_balance numeric;
begin
  -- Lock the wallet row
  select balance into v_balance
  from public.wallets
  where user_id = p_user_id
  for update;

  if v_balance is null then
    raise exception 'Wallet not found for user %', p_user_id;
  end if;

  if v_balance < p_amount then
    raise exception 'Insufficient wallet balance. Available: %, Required: %', v_balance, p_amount;
  end if;

  -- Debit
  update public.wallets
  set balance = balance - p_amount
  where user_id = p_user_id;

  v_balance := v_balance - p_amount;

  -- Ledger entry
  insert into public.wallet_ledger (user_id, type, amount, ref, description, balance_after)
  values (p_user_id, 'DEBIT', p_amount, p_ref, p_description, v_balance);

  return v_balance;
end;
$$ language plpgsql security definer;

-- ============================================================
-- 18. FUNCTION: Wallet credit
-- ============================================================
create or replace function public.wallet_credit(
  p_user_id uuid,
  p_amount  numeric,
  p_ref     text,
  p_description text default ''
)
returns numeric as $$
declare
  v_balance numeric;
begin
  -- Upsert wallet
  insert into public.wallets (user_id, balance)
  values (p_user_id, p_amount)
  on conflict (user_id) do update
  set balance = public.wallets.balance + p_amount;

  select balance into v_balance
  from public.wallets where user_id = p_user_id;

  -- Ledger entry
  insert into public.wallet_ledger (user_id, type, amount, ref, description, balance_after)
  values (p_user_id, 'CREDIT', p_amount, p_ref, p_description, v_balance);

  return v_balance;
end;
$$ language plpgsql security definer;

-- ============================================================
-- 19. STORAGE BUCKETS
-- ============================================================
insert into storage.buckets (id, name, public)
values
  ('receipts', 'receipts', false),
  ('evidence', 'evidence', false)
on conflict (id) do nothing;

-- ============================================================
-- 20. REALTIME: Enable for key tables
-- ============================================================
alter publication supabase_realtime add table public.transactions;
alter publication supabase_realtime add table public.transaction_events;
alter publication supabase_realtime add table public.wallets;
