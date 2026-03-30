"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Download,
  RefreshCw,
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  Zap,
  TrendingUp,
  FileText,
  RotateCcw,
  Inbox,
} from "lucide-react";
import { cn, formatCurrency, formatPhone, timeAgo, getNetworkColor } from "@/lib/utils";
import type { Transaction, TransactionStatus, NetworkCode, ProductType } from "@/lib/types";
import { mockTransactions, networks } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SelectNative } from "@/components/ui/select-native";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const expandVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const STATUS_CONFIG: Record<TransactionStatus, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  DELIVERED: { label: "Delivered", color: "text-emerald-400", bg: "bg-emerald-500/15 border-emerald-500/25", icon: CheckCircle2 },
  PROCESSING: { label: "Processing", color: "text-amber-400", bg: "bg-amber-500/15 border-amber-500/25", icon: Clock },
  FAILED: { label: "Failed", color: "text-red-400", bg: "bg-red-500/15 border-red-500/25", icon: XCircle },
  REVERSED: { label: "Reversed", color: "text-slate-400", bg: "bg-slate-500/15 border-slate-500/25", icon: RotateCcw },
  INITIATED: { label: "Initiated", color: "text-blue-400", bg: "bg-blue-500/15 border-blue-500/25", icon: Zap },
  PAID: { label: "Paid", color: "text-teal-400", bg: "bg-teal-500/15 border-teal-500/25", icon: CheckCircle2 },
};

function StatusBadge({ status }: { status: TransactionStatus }) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold", config.bg, config.color)}>
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}

function StatusTimeline({ tx }: { tx: Transaction }) {
  const statuses: TransactionStatus[] = ["INITIATED", "PAID", "PROCESSING", "DELIVERED"];
  const currentIdx = statuses.indexOf(tx.status);
  const isFailed = tx.status === "FAILED" || tx.status === "REVERSED";

  return (
    <div className="flex items-center gap-1 py-3">
      {statuses.map((s, i) => {
        const isComplete = !isFailed && i <= currentIdx;
        const isCurrent = !isFailed && i === currentIdx;
        const isError = isFailed && i === currentIdx + 1;
        return (
          <div key={s} className="flex items-center gap-1">
            <div
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all",
                isComplete && "bg-primary text-primary-foreground",
                isCurrent && "ring-2 ring-primary/40",
                isError && "bg-red-500 text-white",
                !isComplete && !isError && "bg-muted text-muted-foreground"
              )}
            >
              {isError ? "!" : i + 1}
            </div>
            {i < statuses.length - 1 && (
              <div className={cn("h-0.5 w-6 rounded-full transition-all", isComplete && !isFailed ? "bg-primary" : "bg-muted")} />
            )}
          </div>
        );
      })}
      {isFailed && (
        <div className="ml-2">
          <span className="text-xs font-medium text-red-400">
            {tx.status === "FAILED" ? "Delivery failed" : "Payment reversed"}
          </span>
        </div>
      )}
    </div>
  );
}

function TransactionCard({ tx, index }: { tx: Transaction; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const networkColor = getNetworkColor(tx.network_code);
  const createdDate = new Date(tx.created_at);

  return (
    <motion.div custom={index} variants={fadeUp} initial="hidden" animate="visible">
      <Card
        className={cn(
          "group overflow-hidden transition-all duration-300 hover:border-primary/30",
          expanded && "border-primary/20 glow-primary"
        )}
      >
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center gap-4 p-4 text-left cursor-pointer sm:p-5"
        >
          {/* Network indicator */}
          <div className="relative flex-shrink-0">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl text-xs font-bold"
              style={{
                backgroundColor: `color-mix(in srgb, ${networkColor} 15%, transparent)`,
                color: networkColor,
                border: `1px solid color-mix(in srgb, ${networkColor} 25%, transparent)`,
              }}
            >
              {tx.network_code === "AIRTELTIGO" ? "AT" : tx.network_code.slice(0, 3)}
            </div>
            <div
              className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card"
              style={{ backgroundColor: networkColor }}
            />
          </div>

          {/* Main info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground truncate">
                {tx.bundle_name ?? `₵${tx.amount} Airtime`}
              </span>
              {tx.product_type === "AIRTIME" && (
                <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                  Airtime
                </Badge>
              )}
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {formatPhone(tx.phone)}
            </p>
          </div>

          {/* Amount + Status */}
          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
            <span className="font-heading text-lg font-bold text-foreground">
              {formatCurrency(tx.amount)}
            </span>
            <StatusBadge status={tx.status} />
          </div>

          {/* Time & Expand */}
          <div className="hidden sm:flex flex-col items-end gap-1 flex-shrink-0 ml-2">
            <span className="text-xs text-muted-foreground">{timeAgo(createdDate)}</span>
            <div className={cn("text-muted-foreground transition-transform", expanded && "rotate-180")}>
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>
        </button>

        {/* Expanded details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              variants={expandVariants}
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              className="overflow-hidden"
            >
              <div className="border-t border-border px-4 py-5 sm:px-5">
                {/* Status timeline */}
                <StatusTimeline tx={tx} />

                {/* Detail grid */}
                <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                  <DetailItem label="Transaction Ref" value={tx.tx_ref} mono />
                  <DetailItem label="Payment Provider" value={tx.provider} />
                  <DetailItem label="Provider Ref" value={tx.provider_reference ?? "—"} mono />
                  <DetailItem label="Delivery Ref" value={tx.delivery_reference ?? "—"} mono />
                  <DetailItem label="Product Type" value={tx.product_type} />
                  <DetailItem
                    label="Date"
                    value={createdDate.toLocaleDateString("en-GH", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  />
                </div>

                {/* Action buttons */}
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button size="sm" variant="outline" className="gap-2">
                    <Download className="h-3.5 w-3.5" />
                    Download Receipt
                  </Button>
                  {tx.status === "DELIVERED" && (
                    <Button size="sm" className="gap-2">
                      <RefreshCw className="h-3.5 w-3.5" />
                      Buy Again
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

function DetailItem({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("mt-0.5 text-sm font-medium text-foreground truncate", mono && "font-mono text-xs")}>{value}</p>
    </div>
  );
}

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [networkFilter, setNetworkFilter] = useState<NetworkCode | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | "ALL">("ALL");
  const [productFilter, setProductFilter] = useState<ProductType | "ALL">("ALL");
  const [sortNewest, setSortNewest] = useState(true);

  const filtered = useMemo(() => {
    let result = [...mockTransactions];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (tx) =>
          tx.phone.includes(q) ||
          tx.tx_ref.toLowerCase().includes(q) ||
          (tx.bundle_name?.toLowerCase().includes(q) ?? false)
      );
    }
    if (networkFilter !== "ALL") result = result.filter((tx) => tx.network_code === networkFilter);
    if (statusFilter !== "ALL") result = result.filter((tx) => tx.status === statusFilter);
    if (productFilter !== "ALL") result = result.filter((tx) => tx.product_type === productFilter);

    result.sort((a, b) => {
      const diff = new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return sortNewest ? diff : -diff;
    });

    return result;
  }, [search, networkFilter, statusFilter, productFilter, sortNewest]);

  const stats = useMemo(() => {
    const total = mockTransactions.length;
    const totalSpent = mockTransactions.reduce((s, tx) => s + tx.amount, 0);
    const delivered = mockTransactions.filter((tx) => tx.status === "DELIVERED").length;
    const rate = total > 0 ? Math.round((delivered / total) * 100) : 0;
    return { total, totalSpent, delivered, rate };
  }, []);

  return (
    <section className="relative min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -top-32 left-0 h-[500px] w-[500px] rounded-full bg-primary/6 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Trans<span className="text-gradient">actions</span>
          </h1>
          <p className="mt-2 text-muted-foreground">Your complete transaction history</p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          <StatCard icon={FileText} label="Total" value={stats.total.toString()} />
          <StatCard icon={TrendingUp} label="Total Spent" value={formatCurrency(stats.totalSpent)} />
          <StatCard icon={CheckCircle2} label="Successful" value={stats.delivered.toString()} accent />
          <StatCard icon={Activity} label="Success Rate" value={`${stats.rate}%`} accent />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6"
        >
          <Card className="p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search phone, ref, or bundle…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Network */}
              <SelectNative
                value={networkFilter}
                onChange={(e) => setNetworkFilter(e.target.value as NetworkCode | "ALL")}
                className="w-full sm:w-36"
              >
                <option value="ALL">All Networks</option>
                {networks.map((n) => (
                  <option key={n.code} value={n.code}>{n.name}</option>
                ))}
              </SelectNative>

              {/* Status */}
              <SelectNative
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as TransactionStatus | "ALL")}
                className="w-full sm:w-36"
              >
                <option value="ALL">All Status</option>
                <option value="DELIVERED">Delivered</option>
                <option value="PROCESSING">Processing</option>
                <option value="FAILED">Failed</option>
                <option value="REVERSED">Reversed</option>
                <option value="INITIATED">Initiated</option>
                <option value="PAID">Paid</option>
              </SelectNative>

              {/* Product type */}
              <SelectNative
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value as ProductType | "ALL")}
                className="w-full sm:w-32"
              >
                <option value="ALL">All Types</option>
                <option value="DATA">Data</option>
                <option value="AIRTIME">Airtime</option>
              </SelectNative>

              {/* Sort */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortNewest(!sortNewest)}
                className="gap-2"
              >
                <ArrowUpDown className="h-3.5 w-3.5" />
                {sortNewest ? "Newest" : "Oldest"}
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Results count */}
        <div className="mt-5 mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filtered.length} transaction{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Transaction list */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              filtered.map((tx, i) => <TransactionCard key={tx.id} tx={tx} index={i} />)
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="flex flex-col items-center justify-center py-20">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                    <Inbox className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold">No transactions found</h3>
                  <p className="mt-2 max-w-xs text-center text-sm text-muted-foreground">
                    Try adjusting your filters or search term to find what you&apos;re looking for.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-6"
                    onClick={() => {
                      setSearch("");
                      setNetworkFilter("ALL");
                      setStatusFilter("ALL");
                      setProductFilter("ALL");
                    }}
                  >
                    Clear Filters
                  </Button>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", accent ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground")}>
          <Icon className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="font-heading text-lg font-bold">{value}</p>
        </div>
      </div>
    </Card>
  );
}
