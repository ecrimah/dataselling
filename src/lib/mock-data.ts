import {
  Network,
  Bundle,
  Transaction,
  WalletEntry,
  SavedNumber,
  Testimonial,
  FAQ,
  ReferralStats,
  Referral,
} from "./types";

export const networks: Network[] = [
  { id: "net-1", name: "MTN", code: "MTN", is_active: true },
  { id: "net-2", name: "Telecel", code: "TELECEL", is_active: true },
  { id: "net-3", name: "AirtelTigo", code: "AIRTELTIGO", is_active: true },
];

export const bundles: Bundle[] = [
  // MTN Bundles
  { id: "b-1", network_id: "net-1", network_code: "MTN", name: "MTN 500MB", size_mb: 500, size_label: "500MB", price: 3.5, cost: 3.0, validity: "7 days", is_active: true, sort_order: 1, tags: ["budget"], popular: false },
  { id: "b-2", network_id: "net-1", network_code: "MTN", name: "MTN 1GB", size_mb: 1024, size_label: "1GB", price: 5.5, cost: 4.8, validity: "30 days", is_active: true, sort_order: 2, tags: ["popular", "students"], popular: true },
  { id: "b-3", network_id: "net-1", network_code: "MTN", name: "MTN 2GB", size_mb: 2048, size_label: "2GB", price: 10.0, cost: 8.5, validity: "30 days", is_active: true, sort_order: 3, tags: ["popular", "value"], popular: true },
  { id: "b-4", network_id: "net-1", network_code: "MTN", name: "MTN 3GB", size_mb: 3072, size_label: "3GB", price: 15.0, cost: 13.0, validity: "30 days", is_active: true, sort_order: 4, tags: ["value", "tiktok"], popular: false },
  { id: "b-5", network_id: "net-1", network_code: "MTN", name: "MTN 5GB", size_mb: 5120, size_label: "5GB", price: 25.0, cost: 22.0, validity: "30 days", is_active: true, sort_order: 5, tags: ["remote-work", "best-value"], popular: true },
  { id: "b-6", network_id: "net-1", network_code: "MTN", name: "MTN 10GB", size_mb: 10240, size_label: "10GB", price: 45.0, cost: 40.0, validity: "30 days", is_active: true, sort_order: 6, tags: ["remote-work", "power-user"], popular: false },
  { id: "b-7", network_id: "net-1", network_code: "MTN", name: "MTN 20GB", size_mb: 20480, size_label: "20GB", price: 80.0, cost: 72.0, validity: "30 days", is_active: true, sort_order: 7, tags: ["power-user", "unlimited"], popular: false },
  { id: "b-8", network_id: "net-1", network_code: "MTN", name: "MTN 50GB", size_mb: 51200, size_label: "50GB", price: 150.0, cost: 135.0, validity: "30 days", is_active: true, sort_order: 8, tags: ["power-user", "business"], popular: false },

  // Telecel Bundles
  { id: "b-9", network_id: "net-2", network_code: "TELECEL", name: "Telecel 500MB", size_mb: 500, size_label: "500MB", price: 3.0, cost: 2.5, validity: "7 days", is_active: true, sort_order: 1, tags: ["budget"], popular: false },
  { id: "b-10", network_id: "net-2", network_code: "TELECEL", name: "Telecel 1GB", size_mb: 1024, size_label: "1GB", price: 5.0, cost: 4.3, validity: "30 days", is_active: true, sort_order: 2, tags: ["popular", "students"], popular: true },
  { id: "b-11", network_id: "net-2", network_code: "TELECEL", name: "Telecel 2GB", size_mb: 2048, size_label: "2GB", price: 9.0, cost: 7.8, validity: "30 days", is_active: true, sort_order: 3, tags: ["popular", "value"], popular: true },
  { id: "b-12", network_id: "net-2", network_code: "TELECEL", name: "Telecel 5GB", size_mb: 5120, size_label: "5GB", price: 22.0, cost: 19.0, validity: "30 days", is_active: true, sort_order: 5, tags: ["remote-work", "best-value"], popular: true },
  { id: "b-13", network_id: "net-2", network_code: "TELECEL", name: "Telecel 10GB", size_mb: 10240, size_label: "10GB", price: 40.0, cost: 35.0, validity: "30 days", is_active: true, sort_order: 6, tags: ["remote-work", "power-user"], popular: false },
  { id: "b-14", network_id: "net-2", network_code: "TELECEL", name: "Telecel 20GB", size_mb: 20480, size_label: "20GB", price: 75.0, cost: 67.0, validity: "30 days", is_active: true, sort_order: 7, tags: ["power-user"], popular: false },

  // AirtelTigo Bundles
  { id: "b-15", network_id: "net-3", network_code: "AIRTELTIGO", name: "AirtelTigo 500MB", size_mb: 500, size_label: "500MB", price: 2.5, cost: 2.0, validity: "7 days", is_active: true, sort_order: 1, tags: ["budget"], popular: false },
  { id: "b-16", network_id: "net-3", network_code: "AIRTELTIGO", name: "AirtelTigo 1GB", size_mb: 1024, size_label: "1GB", price: 4.5, cost: 3.8, validity: "30 days", is_active: true, sort_order: 2, tags: ["popular", "students"], popular: true },
  { id: "b-17", network_id: "net-3", network_code: "AIRTELTIGO", name: "AirtelTigo 2GB", size_mb: 2048, size_label: "2GB", price: 8.5, cost: 7.2, validity: "30 days", is_active: true, sort_order: 3, tags: ["value"], popular: false },
  { id: "b-18", network_id: "net-3", network_code: "AIRTELTIGO", name: "AirtelTigo 5GB", size_mb: 5120, size_label: "5GB", price: 20.0, cost: 17.0, validity: "30 days", is_active: true, sort_order: 5, tags: ["remote-work", "best-value"], popular: true },
  { id: "b-19", network_id: "net-3", network_code: "AIRTELTIGO", name: "AirtelTigo 10GB", size_mb: 10240, size_label: "10GB", price: 38.0, cost: 33.0, validity: "30 days", is_active: true, sort_order: 6, tags: ["power-user"], popular: false },
];

export const mockTransactions: Transaction[] = [
  {
    id: "tx-1", tx_ref: "DH-M1K2A-X9F3B1", user_id: "user-1", phone: "0241234567",
    network_id: "net-1", network_code: "MTN", product_type: "DATA", bundle_id: "b-5",
    bundle_name: "MTN 5GB", amount: 25.0, cost: 22.0, margin: 3.0, status: "DELIVERED",
    provider: "MOOLRE", provider_reference: "MOL-12345", delivery_reference: "DEL-001",
    created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
  },
  {
    id: "tx-2", tx_ref: "DH-N3P4Q-Y8G2C3", user_id: "user-1", phone: "0551234567",
    network_id: "net-2", network_code: "TELECEL", product_type: "DATA", bundle_id: "b-12",
    bundle_name: "Telecel 5GB", amount: 22.0, cost: 19.0, margin: 3.0, status: "DELIVERED",
    provider: "WALLET", provider_reference: null, delivery_reference: "DEL-002",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "tx-3", tx_ref: "DH-R5S6T-Z7H1D4", user_id: "user-1", phone: "0271234567",
    network_id: "net-3", network_code: "AIRTELTIGO", product_type: "AIRTIME", bundle_id: null,
    bundle_name: "₵10 Airtime", amount: 10.0, cost: 9.5, margin: 0.5, status: "PROCESSING",
    provider: "PAYSTACK", provider_reference: "PSK-67890", delivery_reference: null,
    created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
  },
  {
    id: "tx-4", tx_ref: "DH-U7V8W-A2I5E6", user_id: "user-1", phone: "0241234567",
    network_id: "net-1", network_code: "MTN", product_type: "DATA", bundle_id: "b-3",
    bundle_name: "MTN 2GB", amount: 10.0, cost: 8.5, margin: 1.5, status: "FAILED",
    provider: "MOOLRE", provider_reference: "MOL-11111", delivery_reference: null,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: "tx-5", tx_ref: "DH-X9Y0Z-B3J6F7", user_id: "user-1", phone: "0201234567",
    network_id: "net-1", network_code: "MTN", product_type: "DATA", bundle_id: "b-6",
    bundle_name: "MTN 10GB", amount: 45.0, cost: 40.0, margin: 5.0, status: "DELIVERED",
    provider: "WALLET", provider_reference: null, delivery_reference: "DEL-005",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 47).toISOString(),
  },
  {
    id: "tx-6", tx_ref: "DH-A1B2C-D4E7G8", user_id: "user-1", phone: "0551234567",
    network_id: "net-2", network_code: "TELECEL", product_type: "AIRTIME", bundle_id: null,
    bundle_name: "₵20 Airtime", amount: 20.0, cost: 19.0, margin: 1.0, status: "DELIVERED",
    provider: "MOOLRE", provider_reference: "MOL-22222", delivery_reference: "DEL-006",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
];

export const mockWalletBalance = 127.5;

export const mockWalletEntries: WalletEntry[] = [
  { id: "w-1", user_id: "user-1", type: "CREDIT", amount: 200.0, ref: "FUND-001", description: "Wallet top-up via MoMo", created_at: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString() },
  { id: "w-2", user_id: "user-1", type: "DEBIT", amount: 22.0, ref: "DH-N3P4Q-Y8G2C3", description: "Telecel 5GB — 0551234567", created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
  { id: "w-3", user_id: "user-1", type: "DEBIT", amount: 45.0, ref: "DH-X9Y0Z-B3J6F7", description: "MTN 10GB — 0201234567", created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() },
  { id: "w-4", user_id: "user-1", type: "CREDIT", amount: 50.0, ref: "FUND-002", description: "Wallet top-up via Card", created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
  { id: "w-5", user_id: "user-1", type: "DEBIT", amount: 5.5, ref: "DH-REF-BONUS", description: "Referral bonus earned", created_at: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString() },
];

export const savedNumbers: SavedNumber[] = [
  { id: "sn-1", phone: "0241234567", label: "My MTN", network_code: "MTN" },
  { id: "sn-2", phone: "0551234567", label: "Wife's Telecel", network_code: "TELECEL" },
  { id: "sn-3", phone: "0271234567", label: "Dad - AT", network_code: "AIRTELTIGO" },
];

export const testimonials: Testimonial[] = [
  { id: "t-1", name: "Kwame Asante", role: "Freelance Designer", avatar: "KA", text: "DataHub is insanely fast. I buy 5GB every Monday and it lands in seconds. No more USSD stress.", rating: 5 },
  { id: "t-2", name: "Abena Mensah", role: "University Student", avatar: "AM", text: "The pricing is transparent and actually cheaper than buying from the network directly. Plus, the receipts are great for tracking my data spend.", rating: 5 },
  { id: "t-3", name: "Kofi Darko", role: "Phone Shop Owner", avatar: "KD", text: "I use the wallet feature to bulk-buy for my customers. The referral programme is a bonus — I've earned over ₵200 this month.", rating: 5 },
  { id: "t-4", name: "Esi Owusu", role: "Remote Worker", avatar: "EO", text: "Finally a data vendor that doesn't look like it was built in 2010. Beautiful app, instant delivery. What's not to love?", rating: 5 },
];

export const faqs: FAQ[] = [
  { question: "How fast is data delivery?", answer: "Most orders are delivered within 5–30 seconds. You'll receive a real-time status update and confirmation receipt." },
  { question: "Which networks do you support?", answer: "We currently support MTN, Telecel (formerly Vodafone), and AirtelTigo. All bundles are delivered instantly." },
  { question: "How do I pay?", answer: "You can pay via Mobile Money (MoMo), debit/credit card, or your DataHub wallet balance. We support Moolre, Paystack, and Flutterwave." },
  { question: "Can I get a refund for failed deliveries?", answer: "Absolutely. If a delivery fails, your payment is automatically reversed to your wallet or original payment method within minutes." },
  { question: "Is there a referral programme?", answer: "Yes! Share your referral code and earn a commission on every purchase your referrals make. Check the Referrals page for details." },
  { question: "Can I schedule automatic top-ups?", answer: "This feature is coming soon! You'll be able to set recurring data purchases for any saved number." },
  { question: "Is my payment information safe?", answer: "We never store your card or MoMo details. All payments are processed through PCI-compliant payment providers (Moolre, Paystack, Flutterwave)." },
];

export const mockReferralStats: ReferralStats = {
  total_referrals: 23,
  active_referrals: 18,
  total_earned: 245.5,
  pending_payout: 45.0,
  referral_code: "KWAME2026",
  referral_link: "https://datahubgh.com/ref/KWAME2026",
};

export const mockReferrals: Referral[] = [
  { id: "r-1", name: "Ama Boateng", joined_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(), total_spent: 120.0, commission_earned: 12.0 },
  { id: "r-2", name: "Yaw Mensah", joined_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), total_spent: 85.0, commission_earned: 8.5 },
  { id: "r-3", name: "Adjoa Serwaa", joined_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 21).toISOString(), total_spent: 200.0, commission_earned: 20.0 },
  { id: "r-4", name: "Nana Agyei", joined_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), total_spent: 45.0, commission_earned: 4.5 },
  { id: "r-5", name: "Efua Oppong", joined_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(), total_spent: 150.0, commission_earned: 15.0 },
];

export function getBundlesForNetwork(networkCode: string): Bundle[] {
  return bundles.filter((b) => b.network_code === networkCode && b.is_active);
}

export function getSmartRecommendations() {
  return [
    {
      category: "Best for Students",
      description: "Affordable bundles to keep you connected on campus",
      icon: "GraduationCap",
      bundles: bundles.filter((b) => b.tags.includes("students")).slice(0, 3),
    },
    {
      category: "Best for Remote Work",
      description: "High-volume bundles for video calls and productivity",
      icon: "Laptop",
      bundles: bundles.filter((b) => b.tags.includes("remote-work")).slice(0, 3),
    },
    {
      category: "Best Value",
      description: "Maximum data for the lowest cost per GB",
      icon: "TrendingUp",
      bundles: bundles.filter((b) => b.tags.includes("best-value")).slice(0, 3),
    },
    {
      category: "Best for TikTok",
      description: "Perfect for streaming short videos all day",
      icon: "Play",
      bundles: bundles.filter((b) => b.tags.includes("tiktok") || b.tags.includes("popular")).slice(0, 3),
    },
  ];
}

export function recommendByBudget(budget: number, networkCode?: string): Bundle[] {
  let available = bundles.filter((b) => b.price <= budget && b.is_active);
  if (networkCode) {
    available = available.filter((b) => b.network_code === networkCode);
  }
  return available.sort((a, b) => b.size_mb / b.price - a.size_mb / a.price).slice(0, 5);
}
