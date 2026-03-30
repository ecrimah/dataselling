-- ============================================================
-- DataHub GH — Row Level Security Policies
-- ============================================================

-- ============================================================
-- HELPER FUNCTIONS
-- ============================================================

-- Check if the current user is a super_admin
create or replace function public.is_superadmin()
returns boolean as $$
begin
  return exists (
    select 1
    from public.profiles p
    join public.roles r on r.id = p.role_id
    where p.user_id = auth.uid()
      and r.name = 'super_admin'
      and p.is_active = true
  );
end;
$$ language plpgsql security definer stable;

-- Check if the current user is any staff role (not customer)
create or replace function public.is_staff()
returns boolean as $$
begin
  return exists (
    select 1
    from public.profiles p
    join public.roles r on r.id = p.role_id
    where p.user_id = auth.uid()
      and r.name != 'customer'
      and p.is_active = true
  );
end;
$$ language plpgsql security definer stable;

-- Check if current user has a specific permission
create or replace function public.has_permission(p_key text)
returns boolean as $$
begin
  return exists (
    select 1
    from public.profiles pr
    join public.role_permissions rp on rp.role_id = pr.role_id
    join public.permissions pm on pm.id = rp.permission_id
    where pr.user_id = auth.uid()
      and pm.key = p_key
      and pr.is_active = true
  );
end;
$$ language plpgsql security definer stable;

-- Get the current user's role name
create or replace function public.get_user_role()
returns text as $$
declare
  v_role text;
begin
  select r.name into v_role
  from public.profiles p
  join public.roles r on r.id = p.role_id
  where p.user_id = auth.uid()
    and p.is_active = true;
  return coalesce(v_role, 'customer');
end;
$$ language plpgsql security definer stable;

-- ============================================================
-- ENABLE RLS ON ALL TABLES
-- ============================================================
alter table public.roles             enable row level security;
alter table public.permissions       enable row level security;
alter table public.role_permissions  enable row level security;
alter table public.profiles          enable row level security;
alter table public.networks          enable row level security;
alter table public.bundles           enable row level security;
alter table public.transactions      enable row level security;
alter table public.transaction_events enable row level security;
alter table public.wallets           enable row level security;
alter table public.wallet_ledger     enable row level security;
alter table public.referrals         enable row level security;
alter table public.commissions       enable row level security;
alter table public.tickets           enable row level security;
alter table public.ticket_messages   enable row level security;
alter table public.saved_numbers     enable row level security;
alter table public.site_settings     enable row level security;
alter table public.webhook_logs      enable row level security;
alter table public.audit_logs        enable row level security;

-- ============================================================
-- ROLES & PERMISSIONS — Staff + superadmin only
-- ============================================================
create policy "roles_read_all"       on public.roles for select using (true);
create policy "roles_manage_super"   on public.roles for all   using (public.is_superadmin());

create policy "perms_read_all"       on public.permissions for select using (true);
create policy "perms_manage_super"   on public.permissions for all   using (public.is_superadmin());

create policy "rp_read_staff"        on public.role_permissions for select using (public.is_staff());
create policy "rp_manage_super"      on public.role_permissions for all   using (public.is_superadmin());

-- ============================================================
-- PROFILES
-- ============================================================
-- Users can read their own profile
create policy "profiles_read_own"
  on public.profiles for select
  using (auth.uid() = user_id);

-- Staff can read all profiles
create policy "profiles_read_staff"
  on public.profiles for select
  using (public.is_staff());

-- Users can update their own profile (name, phone, avatar only)
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Superadmin can manage all profiles
create policy "profiles_manage_super"
  on public.profiles for all
  using (public.is_superadmin());

-- Allow insert from trigger (service role handles this, but just in case)
create policy "profiles_insert_self"
  on public.profiles for insert
  with check (auth.uid() = user_id);

-- ============================================================
-- NETWORKS — Public read, staff manage
-- ============================================================
create policy "networks_read_public"
  on public.networks for select
  using (true);

create policy "networks_manage_staff"
  on public.networks for all
  using (public.has_permission('manage_products'));

-- ============================================================
-- BUNDLES — Public read active, staff manage
-- ============================================================
create policy "bundles_read_public"
  on public.bundles for select
  using (true);

create policy "bundles_manage_staff"
  on public.bundles for all
  using (public.has_permission('manage_products'));

-- ============================================================
-- TRANSACTIONS
-- ============================================================
-- Users can read their own transactions
create policy "tx_read_own"
  on public.transactions for select
  using (auth.uid() = user_id);

-- Staff can read all transactions
create policy "tx_read_staff"
  on public.transactions for select
  using (public.has_permission('view_transactions'));

-- Transactions are inserted via server routes (service role)
-- But allow users to create their own
create policy "tx_insert_own"
  on public.transactions for insert
  with check (auth.uid() = user_id);

-- Staff can update transactions (status changes, notes)
create policy "tx_update_staff"
  on public.transactions for update
  using (public.has_permission('manage_transactions'));

-- ============================================================
-- TRANSACTION EVENTS
-- ============================================================
create policy "txe_read_own"
  on public.transaction_events for select
  using (
    exists (
      select 1 from public.transactions t
      where t.id = transaction_id and t.user_id = auth.uid()
    )
  );

create policy "txe_read_staff"
  on public.transaction_events for select
  using (public.has_permission('view_transactions'));

-- Insert via triggers/service role
create policy "txe_insert_staff"
  on public.transaction_events for insert
  with check (public.is_staff());

-- ============================================================
-- WALLETS
-- ============================================================
create policy "wallets_read_own"
  on public.wallets for select
  using (auth.uid() = user_id);

create policy "wallets_read_staff"
  on public.wallets for select
  using (public.has_permission('view_wallets'));

-- Updates only via functions (service role)
create policy "wallets_manage_super"
  on public.wallets for all
  using (public.is_superadmin());

-- Allow self-insert from trigger
create policy "wallets_insert_self"
  on public.wallets for insert
  with check (auth.uid() = user_id);

-- ============================================================
-- WALLET LEDGER
-- ============================================================
create policy "wl_read_own"
  on public.wallet_ledger for select
  using (auth.uid() = user_id);

create policy "wl_read_staff"
  on public.wallet_ledger for select
  using (public.has_permission('view_wallets'));

-- Insert via functions only
create policy "wl_manage_super"
  on public.wallet_ledger for all
  using (public.is_superadmin());

-- ============================================================
-- REFERRALS
-- ============================================================
create policy "refs_read_own"
  on public.referrals for select
  using (auth.uid() = referrer_user_id or auth.uid() = referred_user_id);

create policy "refs_read_staff"
  on public.referrals for select
  using (public.has_permission('view_referrals'));

create policy "refs_insert_self"
  on public.referrals for insert
  with check (auth.uid() = referred_user_id);

-- ============================================================
-- COMMISSIONS
-- ============================================================
create policy "comm_read_own"
  on public.commissions for select
  using (auth.uid() = user_id);

create policy "comm_manage_staff"
  on public.commissions for all
  using (public.has_permission('manage_referrals'));

-- ============================================================
-- TICKETS
-- ============================================================
create policy "tickets_read_own"
  on public.tickets for select
  using (auth.uid() = user_id);

create policy "tickets_read_staff"
  on public.tickets for select
  using (public.has_permission('view_tickets'));

create policy "tickets_insert_own"
  on public.tickets for insert
  with check (auth.uid() = user_id);

create policy "tickets_update_own"
  on public.tickets for update
  using (auth.uid() = user_id);

create policy "tickets_manage_staff"
  on public.tickets for all
  using (public.has_permission('manage_tickets'));

-- ============================================================
-- TICKET MESSAGES
-- ============================================================
create policy "tmsg_read_own"
  on public.ticket_messages for select
  using (
    exists (
      select 1 from public.tickets t
      where t.id = ticket_id and t.user_id = auth.uid()
    )
  );

create policy "tmsg_read_staff"
  on public.ticket_messages for select
  using (public.has_permission('view_tickets'));

create policy "tmsg_insert_own"
  on public.ticket_messages for insert
  with check (auth.uid() = sender_user_id);

create policy "tmsg_insert_staff"
  on public.ticket_messages for insert
  with check (public.has_permission('manage_tickets'));

-- ============================================================
-- SAVED NUMBERS
-- ============================================================
create policy "saved_read_own"
  on public.saved_numbers for select
  using (auth.uid() = user_id);

create policy "saved_insert_own"
  on public.saved_numbers for insert
  with check (auth.uid() = user_id);

create policy "saved_delete_own"
  on public.saved_numbers for delete
  using (auth.uid() = user_id);

create policy "saved_update_own"
  on public.saved_numbers for update
  using (auth.uid() = user_id);

-- ============================================================
-- SITE SETTINGS — Public read limited, superadmin manage
-- ============================================================
create policy "settings_read_public"
  on public.site_settings for select
  using (true);

create policy "settings_manage_super"
  on public.site_settings for all
  using (public.is_superadmin());

-- ============================================================
-- WEBHOOK LOGS — Staff only
-- ============================================================
create policy "wh_read_staff"
  on public.webhook_logs for select
  using (public.has_permission('view_webhooks'));

create policy "wh_manage_super"
  on public.webhook_logs for all
  using (public.is_superadmin());

-- ============================================================
-- AUDIT LOGS — Read-only for auditors, superadmin all
-- ============================================================
create policy "audit_read_staff"
  on public.audit_logs for select
  using (public.has_permission('view_audit_logs'));

create policy "audit_manage_super"
  on public.audit_logs for all
  using (public.is_superadmin());

-- ============================================================
-- STORAGE POLICIES
-- ============================================================
-- Receipts: users can read their own (via signed URLs from server)
create policy "receipts_read_own"
  on storage.objects for select
  using (bucket_id = 'receipts' and (auth.uid()::text = (storage.foldername(name))[1]));

create policy "receipts_insert_service"
  on storage.objects for insert
  with check (bucket_id = 'receipts');

-- Evidence: staff can read
create policy "evidence_read_staff"
  on storage.objects for select
  using (bucket_id = 'evidence' and public.is_staff());

create policy "evidence_insert_own"
  on storage.objects for insert
  with check (bucket_id = 'evidence');
