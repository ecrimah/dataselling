# DataHub GH — Supabase Setup Guide

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your **Project URL** and **Anon Key** from Settings → API
3. Note your **Service Role Key** (keep this secret — server-side only)

## 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

## 3. Run Migrations

Execute the SQL files in order in the Supabase SQL Editor:

1. **`supabase/migrations/00001_schema.sql`** — Creates all tables, types, functions, triggers
2. **`supabase/migrations/00002_rls.sql`** — Enables RLS and creates all policies
3. **`supabase/migrations/00003_seed.sql`** — Seeds roles, permissions, networks, bundles, settings

## 4. Enable Realtime

The migration enables Realtime on `transactions`, `transaction_events`, and `wallets`.
Verify in Dashboard → Database → Replication that these tables are enabled.

## 5. Enable Auth Providers

In Dashboard → Authentication → Providers:
- Enable **Email** (with confirm email optional for dev)
- Enable **Phone** if you want SMS OTP
- Enable **Google** (optional)

## 6. Storage Buckets

The migration creates two private buckets:
- `receipts` — for PDF receipts
- `evidence` — for support ticket attachments

## 7. Verify Setup

After running all migrations, check:
- [ ] `roles` table has 8 rows
- [ ] `permissions` table has 18 rows
- [ ] `networks` table has 3 rows (MTN, Telecel, AirtelTigo)
- [ ] `bundles` table has 31 rows
- [ ] `site_settings` has 1 row
- [ ] RLS is enabled on all tables (check via SQL: `select tablename, rowsecurity from pg_tables where schemaname = 'public'`)

## Database Architecture

### Tables
| Table | Purpose |
|-------|---------|
| `profiles` | Extends auth.users with app data |
| `roles` | RBAC role definitions |
| `permissions` | Granular permission keys |
| `role_permissions` | Many-to-many role↔permission |
| `networks` | MTN, Telecel, AirtelTigo |
| `bundles` | Data bundle catalog |
| `transactions` | Purchase records |
| `transaction_events` | Status change timeline |
| `wallets` | User wallet balances |
| `wallet_ledger` | Credit/debit history |
| `referrals` | Referral relationships |
| `commissions` | Referral earnings |
| `tickets` | Support tickets |
| `ticket_messages` | Ticket thread |
| `saved_numbers` | User's favourite numbers |
| `site_settings` | Global platform config |
| `webhook_logs` | Payment webhook records |
| `audit_logs` | Sensitive action trail |

### Key Functions
| Function | Purpose |
|----------|---------|
| `is_superadmin()` | Check if current user is super_admin |
| `is_staff()` | Check if current user has any staff role |
| `has_permission(key)` | Check if current user has a specific permission |
| `get_user_role()` | Get current user's role name |
| `wallet_debit(...)` | Atomic wallet debit with balance check |
| `wallet_credit(...)` | Atomic wallet credit with upsert |

### Triggers
- **`handle_new_user`** — Auto-creates profile + wallet on signup
- **`handle_updated_at`** — Updates `updated_at` on row changes
- **`handle_tx_status_change`** — Auto-logs transaction status events
- **`handle_tx_created`** — Logs initial transaction event
