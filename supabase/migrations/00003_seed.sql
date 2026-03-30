-- ============================================================
-- DataHub GH — Seed Data
-- ============================================================

-- ============================================================
-- 1. ROLES
-- ============================================================
insert into public.roles (name, description) values
  ('super_admin',    'Platform owner with full access'),
  ('admin_manager',  'Administrative manager with broad access'),
  ('finance',        'Finance team — view transactions, wallets, exports'),
  ('support_agent',  'Customer support — manage tickets, view transactions'),
  ('ops_agent',      'Operations — manage deliveries, retry failed transactions'),
  ('agent_manager',  'Manages agent network and commissions'),
  ('auditor_readonly', 'Read-only access to audit logs and reports'),
  ('customer',       'Regular customer')
on conflict (name) do nothing;

-- ============================================================
-- 2. PERMISSIONS
-- ============================================================
insert into public.permissions (key, description) values
  -- Products
  ('manage_products',     'Create, edit, delete networks and bundles'),
  ('view_products',       'View product catalog (admin view)'),
  -- Transactions
  ('view_transactions',   'View all transactions'),
  ('manage_transactions', 'Update transaction status, retry, resolve'),
  ('export_transactions', 'Export transaction data as CSV'),
  -- Wallets
  ('view_wallets',        'View all user wallets and ledger'),
  ('manage_wallets',      'Manual wallet adjustments'),
  -- Users
  ('view_users',          'View user profiles'),
  ('manage_users',        'Ban, activate, change roles'),
  -- Tickets
  ('view_tickets',        'View all support tickets'),
  ('manage_tickets',      'Assign, respond, close tickets'),
  -- Referrals
  ('view_referrals',      'View referral stats'),
  ('manage_referrals',    'Manage commission payouts'),
  -- System
  ('view_webhooks',       'View webhook logs'),
  ('manage_settings',     'Edit site settings and feature flags'),
  ('view_audit_logs',     'View audit trail'),
  ('manage_rbac',         'Manage roles and permissions'),
  ('view_dashboard',      'View admin dashboard overview'),
  ('manage_fraud',        'Manage fraud controls and blocked numbers')
on conflict (key) do nothing;

-- ============================================================
-- 3. ROLE-PERMISSION MAPPINGS
-- ============================================================

-- super_admin gets everything
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.name = 'super_admin'
on conflict do nothing;

-- admin_manager
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.name = 'admin_manager'
  and p.key in (
    'manage_products', 'view_products',
    'view_transactions', 'manage_transactions', 'export_transactions',
    'view_wallets',
    'view_users', 'manage_users',
    'view_tickets', 'manage_tickets',
    'view_referrals', 'manage_referrals',
    'view_dashboard', 'view_audit_logs'
  )
on conflict do nothing;

-- finance
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.name = 'finance'
  and p.key in (
    'view_transactions', 'export_transactions',
    'view_wallets',
    'view_referrals',
    'view_dashboard'
  )
on conflict do nothing;

-- support_agent
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.name = 'support_agent'
  and p.key in (
    'view_transactions',
    'view_tickets', 'manage_tickets',
    'view_users',
    'view_dashboard'
  )
on conflict do nothing;

-- ops_agent
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.name = 'ops_agent'
  and p.key in (
    'view_transactions', 'manage_transactions',
    'view_products',
    'view_webhooks',
    'view_dashboard'
  )
on conflict do nothing;

-- agent_manager
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.name = 'agent_manager'
  and p.key in (
    'view_referrals', 'manage_referrals',
    'view_users',
    'view_transactions',
    'view_dashboard'
  )
on conflict do nothing;

-- auditor_readonly
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.name = 'auditor_readonly'
  and p.key in (
    'view_transactions',
    'view_wallets',
    'view_users',
    'view_tickets',
    'view_referrals',
    'view_webhooks',
    'view_audit_logs',
    'view_dashboard'
  )
on conflict do nothing;

-- ============================================================
-- 4. NETWORKS
-- ============================================================
insert into public.networks (name, code, is_active, sort_order) values
  ('MTN',        'MTN',        true, 1),
  ('Telecel',    'TELECEL',    true, 2),
  ('AirtelTigo', 'AIRTELTIGO', true, 3)
on conflict (code) do nothing;

-- ============================================================
-- 5. BUNDLES
-- ============================================================

-- MTN Bundles
insert into public.bundles (network_id, name, size_mb, size_label, price, cost, validity, sort_order, tags, popular)
select n.id, b.name, b.size_mb, b.size_label, b.price, b.cost, b.validity, b.sort_order, b.tags, b.popular
from public.networks n
cross join (values
  ('MTN 500MB',  500,   '500MB',  3.50,   3.00,  '7 days',  1, array['budget'],                        false),
  ('MTN 1GB',    1024,  '1GB',    5.50,   4.80,  '30 days', 2, array['popular', 'students'],            true),
  ('MTN 2GB',    2048,  '2GB',    10.00,  8.50,  '30 days', 3, array['popular', 'value'],               true),
  ('MTN 3GB',    3072,  '3GB',    15.00,  13.00, '30 days', 4, array['value', 'tiktok'],                false),
  ('MTN 5GB',    5120,  '5GB',    25.00,  22.00, '30 days', 5, array['remote-work', 'best-value'],      true),
  ('MTN 8GB',    8192,  '8GB',    35.00,  31.00, '30 days', 6, array['remote-work', 'value'],           false),
  ('MTN 10GB',   10240, '10GB',   45.00,  40.00, '30 days', 7, array['remote-work', 'power-user'],      false),
  ('MTN 15GB',   15360, '15GB',   60.00,  54.00, '30 days', 8, array['power-user'],                     false),
  ('MTN 20GB',   20480, '20GB',   80.00,  72.00, '30 days', 9, array['power-user', 'unlimited'],        false),
  ('MTN 30GB',   30720, '30GB',   110.00, 99.00, '30 days', 10, array['power-user', 'business'],        false),
  ('MTN 50GB',   51200, '50GB',   150.00, 135.00,'30 days', 11, array['power-user', 'business'],        false),
  ('MTN 100GB',  102400,'100GB',  250.00, 225.00,'30 days', 12, array['business', 'unlimited'],         false)
) as b(name, size_mb, size_label, price, cost, validity, sort_order, tags, popular)
where n.code = 'MTN';

-- Telecel Bundles
insert into public.bundles (network_id, name, size_mb, size_label, price, cost, validity, sort_order, tags, popular)
select n.id, b.name, b.size_mb, b.size_label, b.price, b.cost, b.validity, b.sort_order, b.tags, b.popular
from public.networks n
cross join (values
  ('Telecel 500MB',  500,   '500MB',  3.00,   2.50,  '7 days',  1, array['budget'],                    false),
  ('Telecel 1GB',    1024,  '1GB',    5.00,   4.30,  '30 days', 2, array['popular', 'students'],        true),
  ('Telecel 2GB',    2048,  '2GB',    9.00,   7.80,  '30 days', 3, array['popular', 'value'],           true),
  ('Telecel 3GB',    3072,  '3GB',    13.00,  11.00, '30 days', 4, array['value'],                      false),
  ('Telecel 5GB',    5120,  '5GB',    22.00,  19.00, '30 days', 5, array['remote-work', 'best-value'],  true),
  ('Telecel 8GB',    8192,  '8GB',    32.00,  28.00, '30 days', 6, array['remote-work'],                false),
  ('Telecel 10GB',   10240, '10GB',   40.00,  35.00, '30 days', 7, array['remote-work', 'power-user'],  false),
  ('Telecel 15GB',   15360, '15GB',   55.00,  49.00, '30 days', 8, array['power-user'],                 false),
  ('Telecel 20GB',   20480, '20GB',   75.00,  67.00, '30 days', 9, array['power-user'],                 false),
  ('Telecel 50GB',   51200, '50GB',   140.00, 126.00,'30 days', 10, array['business'],                  false)
) as b(name, size_mb, size_label, price, cost, validity, sort_order, tags, popular)
where n.code = 'TELECEL';

-- AirtelTigo Bundles
insert into public.bundles (network_id, name, size_mb, size_label, price, cost, validity, sort_order, tags, popular)
select n.id, b.name, b.size_mb, b.size_label, b.price, b.cost, b.validity, b.sort_order, b.tags, b.popular
from public.networks n
cross join (values
  ('AirtelTigo 500MB',  500,   '500MB',  2.50,   2.00,  '7 days',  1, array['budget'],                    false),
  ('AirtelTigo 1GB',    1024,  '1GB',    4.50,   3.80,  '30 days', 2, array['popular', 'students'],        true),
  ('AirtelTigo 2GB',    2048,  '2GB',    8.50,   7.20,  '30 days', 3, array['value'],                      false),
  ('AirtelTigo 3GB',    3072,  '3GB',    12.00,  10.00, '30 days', 4, array['value', 'tiktok'],             false),
  ('AirtelTigo 5GB',    5120,  '5GB',    20.00,  17.00, '30 days', 5, array['remote-work', 'best-value'],  true),
  ('AirtelTigo 8GB',    8192,  '8GB',    30.00,  26.00, '30 days', 6, array['remote-work'],                false),
  ('AirtelTigo 10GB',   10240, '10GB',   38.00,  33.00, '30 days', 7, array['power-user'],                 false),
  ('AirtelTigo 20GB',   20480, '20GB',   70.00,  63.00, '30 days', 8, array['power-user'],                 false),
  ('AirtelTigo 50GB',   51200, '50GB',   130.00, 117.00,'30 days', 9, array['business'],                   false)
) as b(name, size_mb, size_label, price, cost, validity, sort_order, tags, popular)
where n.code = 'AIRTELTIGO';

-- ============================================================
-- 6. SITE SETTINGS (single row)
-- ============================================================
insert into public.site_settings (
  brand_name,
  tagline,
  support_phone,
  support_email,
  whatsapp_number,
  socials,
  payment_config,
  feature_flags
) values (
  'DataHub GH',
  'Buy Data in Seconds — Delivered Instantly.',
  '+233 XX XXX XXXX',
  'support@datahubgh.com',
  '+233XXXXXXXXX',
  '{"twitter": "https://twitter.com/datahubgh", "instagram": "https://instagram.com/datahubgh"}',
  '{
    "moolre":      {"enabled": true,  "is_primary": true},
    "paystack":    {"enabled": true,  "is_primary": false},
    "flutterwave": {"enabled": false, "is_primary": false},
    "wallet":      {"enabled": true}
  }',
  '{
    "referrals":        true,
    "scheduled_topups": false,
    "family_packs":     false,
    "airtime":          true,
    "bills":            false,
    "tv_subscriptions": false,
    "agent_network":    false,
    "kyc":              false
  }'
);
