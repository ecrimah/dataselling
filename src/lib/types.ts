export type NetworkCode = "MTN" | "TELECEL" | "AIRTELTIGO";

export interface Network {
  id: string;
  name: string;
  code: NetworkCode;
  is_active: boolean;
  logo?: string;
}

export interface Bundle {
  id: string;
  network_id: string;
  network_code: NetworkCode;
  name: string;
  size_mb: number;
  size_label: string;
  price: number;
  cost: number;
  validity: string;
  is_active: boolean;
  sort_order: number;
  tags: string[];
  popular?: boolean;
}

export type ProductType = "DATA" | "AIRTIME";

export type TransactionStatus =
  | "INITIATED"
  | "PAID"
  | "PROCESSING"
  | "DELIVERED"
  | "FAILED"
  | "REVERSED";

export type PaymentProvider = "MOOLRE" | "PAYSTACK" | "FLUTTERWAVE" | "WALLET";

export interface Transaction {
  id: string;
  tx_ref: string;
  user_id: string | null;
  phone: string;
  network_id: string;
  network_code: NetworkCode;
  product_type: ProductType;
  bundle_id: string | null;
  bundle_name?: string;
  amount: number;
  cost: number;
  margin: number;
  status: TransactionStatus;
  provider: PaymentProvider;
  provider_reference: string | null;
  delivery_reference: string | null;
  created_at: string;
  updated_at: string;
}

export interface TransactionEvent {
  id: string;
  transaction_id: string;
  status: TransactionStatus;
  message: string;
  created_at: string;
}

export interface WalletBalance {
  user_id: string;
  balance: number;
}

export type WalletEntryType = "CREDIT" | "DEBIT";

export interface WalletEntry {
  id: string;
  user_id: string;
  type: WalletEntryType;
  amount: number;
  ref: string;
  description: string;
  created_at: string;
}

export interface SavedNumber {
  id: string;
  phone: string;
  label: string;
  network_code: NetworkCode;
}

export interface SmartRecommendation {
  category: string;
  description: string;
  icon: string;
  bundles: Bundle[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  body: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  created_at: string;
}

export interface ReferralStats {
  total_referrals: number;
  active_referrals: number;
  total_earned: number;
  pending_payout: number;
  referral_code: string;
  referral_link: string;
}

export interface Referral {
  id: string;
  name: string;
  joined_at: string;
  total_spent: number;
  commission_earned: number;
}
