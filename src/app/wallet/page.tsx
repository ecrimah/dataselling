"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Smartphone,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Scale,
  Lock,
} from "lucide-react";
import { cn, formatCurrency, timeAgo } from "@/lib/utils";
import type { WalletEntryType } from "@/lib/types";
import { mockWalletBalance, mockWalletEntries } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const QUICK_AMOUNTS = [10, 20, 50, 100, 200, 500];

export default function WalletPage() {
  const [showFund, setShowFund] = useState(false);
  const [fundAmount, setFundAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"momo" | "card">("momo");
  const [fundSuccess, setFundSuccess] = useState(false);
  const [funding, setFunding] = useState(false);
  const [ledgerTab, setLedgerTab] = useState("all");

  const walletStats = useMemo(() => {
    const totalCredit = mockWalletEntries.filter((e) => e.type === "CREDIT").reduce((s, e) => s + e.amount, 0);
    const totalDebit = mockWalletEntries.filter((e) => e.type === "DEBIT").reduce((s, e) => s + e.amount, 0);
    return { totalCredit, totalDebit, net: totalCredit - totalDebit };
  }, []);

  const sortedEntries = useMemo(() => {
    return [...mockWalletEntries].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }, []);

  const filteredEntries = useMemo(() => {
    if (ledgerTab === "credits") return sortedEntries.filter((e) => e.type === "CREDIT");
    if (ledgerTab === "debits") return sortedEntries.filter((e) => e.type === "DEBIT");
    return sortedEntries;
  }, [ledgerTab, sortedEntries]);

  const runningBalances = useMemo(() => {
    const chronological = [...mockWalletEntries].sort(
      (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
    const map = new Map<string, number>();
    let balance = 0;
    for (const entry of chronological) {
      balance += entry.type === "CREDIT" ? entry.amount : -entry.amount;
      map.set(entry.id, balance);
    }
    return map;
  }, []);

  const handleFund = async () => {
    setFunding(true);
    await new Promise((r) => setTimeout(r, 1500));
    setFunding(false);
    setFundSuccess(true);
    setTimeout(() => {
      setFundSuccess(false);
      setShowFund(false);
      setFundAmount("");
    }, 3000);
  };

  return (
    <section className="relative min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-primary/6 blur-[120px]" />
      <div className="pointer-events-none absolute top-64 left-0 h-[300px] w-[300px] rounded-full bg-info/5 blur-[100px]" />

      <div className="relative mx-auto max-w-4xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Wal<span className="text-gradient">let</span>
          </h1>
          <p className="mt-2 text-muted-foreground">Manage your funds and view transaction history</p>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mt-8"
        >
          <Card className="relative overflow-hidden p-0">
            {/* Decorative bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-info/5" />
            <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/10 blur-[80px]" />

            <div className="relative p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                {/* Balance */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                      <Wallet className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Available Balance</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
                      {formatCurrency(mockWalletBalance)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Last top-up: {timeAgo(new Date(sortedEntries.find((e) => e.type === "CREDIT")?.created_at ?? Date.now()))}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    size="lg"
                    className="gap-2 glow-primary"
                    onClick={() => {
                      setShowFund(!showFund);
                      setFundSuccess(false);
                    }}
                  >
                    <Plus className="h-4 w-4" />
                    Fund Wallet
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2 relative" disabled>
                    <ArrowUpRight className="h-4 w-4" />
                    Withdraw
                    <Badge className="absolute -top-2 -right-2 text-[9px] px-1.5 py-0" variant="secondary">
                      Soon
                    </Badge>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Fund Wallet Section */}
        <AnimatePresence>
          {showFund && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: "auto", opacity: 1, marginTop: 12 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <Card className="p-6 border-primary/20">
                {fundSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center py-6"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15">
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold">Top-up Successful!</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatCurrency(Number(fundAmount))} has been added to your wallet.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-5">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <h3 className="font-heading text-base font-semibold">Fund Your Wallet</h3>
                    </div>

                    {/* Amount input */}
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Amount (GHC)</label>
                      <div className="relative mt-1.5">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg font-bold text-muted-foreground">₵</span>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={fundAmount}
                          onChange={(e) => setFundAmount(e.target.value)}
                          className="pl-8 text-lg font-heading font-bold h-12"
                          min={1}
                        />
                      </div>
                    </div>

                    {/* Quick amounts */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {QUICK_AMOUNTS.map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setFundAmount(amt.toString())}
                          className={cn(
                            "rounded-lg border px-4 py-2 text-sm font-semibold transition-all cursor-pointer",
                            fundAmount === amt.toString()
                              ? "border-primary bg-primary/15 text-primary"
                              : "border-border bg-muted/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                          )}
                        >
                          ₵{amt}
                        </button>
                      ))}
                    </div>

                    {/* Payment method */}
                    <div className="mt-6">
                      <label className="text-sm font-medium text-muted-foreground">Payment Method</label>
                      <div className="mt-2 grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setPaymentMethod("momo")}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border p-4 transition-all cursor-pointer",
                            paymentMethod === "momo"
                              ? "border-primary bg-primary/10"
                              : "border-border bg-muted/30 hover:border-primary/30"
                          )}
                        >
                          <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", paymentMethod === "momo" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground")}>
                            <Smartphone className="h-5 w-5" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-semibold text-foreground">Mobile Money</p>
                            <p className="text-xs text-muted-foreground">MTN MoMo, Telecel Cash</p>
                          </div>
                        </button>
                        <button
                          onClick={() => setPaymentMethod("card")}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border p-4 transition-all cursor-pointer",
                            paymentMethod === "card"
                              ? "border-primary bg-primary/10"
                              : "border-border bg-muted/30 hover:border-primary/30"
                          )}
                        >
                          <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", paymentMethod === "card" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground")}>
                            <CreditCard className="h-5 w-5" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-semibold text-foreground">Card</p>
                            <p className="text-xs text-muted-foreground">Visa, Mastercard</p>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Top up button */}
                    <Button
                      className="mt-6 w-full gap-2 glow-primary"
                      size="lg"
                      disabled={!fundAmount || Number(fundAmount) <= 0 || funding}
                      onClick={handleFund}
                    >
                      {funding ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                          Processing…
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4" />
                          Top Up {fundAmount ? formatCurrency(Number(fundAmount)) : ""}
                        </>
                      )}
                    </Button>

                    <p className="mt-3 text-center text-xs text-muted-foreground">
                      Payments processed securely via Moolre &amp; Paystack
                    </p>
                  </>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-8 grid grid-cols-3 gap-3"
        >
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <TrendingUp className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Credited</p>
                <p className="font-heading text-lg font-bold text-emerald-400">{formatCurrency(walletStats.totalCredit)}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/15 text-red-400">
                <TrendingDown className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Debited</p>
                <p className="font-heading text-lg font-bold text-red-400">{formatCurrency(walletStats.totalDebit)}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Scale className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Net Balance</p>
                <p className="font-heading text-lg font-bold">{formatCurrency(walletStats.net)}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Wallet Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8"
        >
          <Tabs value={ledgerTab} onValueChange={setLedgerTab}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading text-xl font-semibold">Wallet Ledger</h2>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="credits">Credits</TabsTrigger>
                <TabsTrigger value="debits">Debits</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value={ledgerTab}>
              <div className="space-y-3">
                <AnimatePresence mode="wait">
                  {filteredEntries.length > 0 ? (
                    filteredEntries.map((entry, i) => {
                      const isCredit = entry.type === "CREDIT";
                      const entryDate = new Date(entry.created_at);
                      const balance = runningBalances.get(entry.id) ?? 0;

                      return (
                        <motion.div
                          key={entry.id}
                          custom={i}
                          variants={fadeUp}
                          initial="hidden"
                          animate="visible"
                        >
                          <Card className="p-4 sm:p-5 transition-all hover:border-primary/20">
                            <div className="flex items-center gap-4">
                              {/* Type indicator */}
                              <div
                                className={cn(
                                  "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl",
                                  isCredit
                                    ? "bg-emerald-500/15 text-emerald-400"
                                    : "bg-red-500/15 text-red-400"
                                )}
                              >
                                {isCredit ? (
                                  <ArrowDownLeft className="h-5 w-5" />
                                ) : (
                                  <ArrowUpRight className="h-5 w-5" />
                                )}
                              </div>

                              {/* Description */}
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-foreground truncate">{entry.description}</p>
                                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                                  <span className="font-mono">{entry.ref}</span>
                                  <span className="text-border">•</span>
                                  <span>{timeAgo(entryDate)}</span>
                                </div>
                              </div>

                              {/* Amount & running balance */}
                              <div className="flex flex-col items-end flex-shrink-0">
                                <span
                                  className={cn(
                                    "font-heading text-lg font-bold",
                                    isCredit ? "text-emerald-400" : "text-red-400"
                                  )}
                                >
                                  {isCredit ? "+" : "−"}{formatCurrency(entry.amount)}
                                </span>
                                <span className="mt-0.5 text-xs text-muted-foreground">
                                  Bal: {formatCurrency(balance)}
                                </span>
                              </div>
                            </div>
                          </Card>
                        </motion.div>
                      );
                    })
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                    >
                      <Card className="flex flex-col items-center justify-center py-16">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
                          <Wallet className="h-7 w-7 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-heading text-base font-semibold">No entries found</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {ledgerTab === "credits" ? "No credit entries yet." : "No debit entries yet."}
                        </p>
                      </Card>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
