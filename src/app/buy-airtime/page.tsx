"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  PhoneCall,
  Wallet,
  Smartphone,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  Download,
  RotateCcw,
  Share2,
  Shield,
  Zap,
  Loader2,
  X,
  Minus,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatCurrency,
  formatPhone,
  generateTxRef,
  sleep,
} from "@/lib/utils";
import type { NetworkCode, TransactionStatus } from "@/lib/types";
import { networks, savedNumbers, mockWalletBalance } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type PaymentMethod = "WALLET" | "MOOLRE" | "PAYSTACK";

const quickAmounts = [1, 2, 5, 10, 20, 50, 100];

const statusTimeline: TransactionStatus[] = [
  "INITIATED",
  "PAID",
  "PROCESSING",
  "DELIVERED",
];

const statusLabels: Record<string, string> = {
  INITIATED: "Order Placed",
  PAID: "Payment Confirmed",
  PROCESSING: "Sending Airtime",
  DELIVERED: "Delivered!",
};

export default function BuyAirtimePage() {
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkCode | null>(null);
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<TransactionStatus | null>(null);
  const [txRef, setTxRef] = useState("");
  const [completedStatuses, setCompletedStatuses] = useState<TransactionStatus[]>([]);

  const phoneValid = /^0\d{9}$/.test(phone);
  const amountNum = typeof amount === "number" ? amount : 0;
  const amountValid = amountNum >= 1 && amountNum <= 500;
  const canSubmit = selectedNetwork && phoneValid && amountValid && paymentMethod;

  const handleNetworkSelect = useCallback((code: NetworkCode) => {
    setSelectedNetwork(code);
  }, []);

  const handleSavedNumber = useCallback((savedPhone: string, networkCode: NetworkCode) => {
    setPhone(savedPhone);
    setSelectedNetwork(networkCode);
  }, []);

  const handleAmountChange = useCallback((value: string) => {
    const num = value === "" ? "" : parseFloat(value);
    if (num === "" || (!isNaN(num) && num >= 0 && num <= 500)) {
      setAmount(num === "" ? "" : num);
    }
  }, []);

  const adjustAmount = useCallback((delta: number) => {
    setAmount((prev) => {
      const current = typeof prev === "number" ? prev : 0;
      const next = Math.max(1, Math.min(500, current + delta));
      return next;
    });
  }, []);

  const handlePay = useCallback(async () => {
    if (!canSubmit) return;
    setIsProcessing(true);
    const ref = generateTxRef();
    setTxRef(ref);
    setShowConfirmation(true);
    setCompletedStatuses([]);
    setCurrentStatus(null);

    for (const status of statusTimeline) {
      await sleep(1200);
      setCurrentStatus(status);
      setCompletedStatuses((prev) => [...prev, status]);
    }
    setIsProcessing(false);
  }, [canSubmit]);

  const handleBuyAgain = useCallback(() => {
    setShowConfirmation(false);
    setCurrentStatus(null);
    setCompletedStatuses([]);
    setTxRef("");
    setAmount("");
    setPaymentMethod(null);
    setPhone("");
    setSelectedNetwork(null);
  }, []);

  const networkColorMap: Record<NetworkCode, { bg: string; text: string; border: string }> = {
    MTN: { bg: "bg-[#FFCC00]/10", text: "text-[#FFCC00]", border: "border-[#FFCC00]" },
    TELECEL: { bg: "bg-[#E60000]/10", text: "text-[#E60000]", border: "border-[#E60000]" },
    AIRTELTIGO: { bg: "bg-[#FF6B00]/10", text: "text-[#FF6B00]", border: "border-[#FF6B00]" },
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence>
        {showConfirmation && (
          <ConfirmationOverlay
            txRef={txRef}
            network={selectedNetwork!}
            phone={phone}
            amount={amountNum}
            paymentMethod={paymentMethod!}
            currentStatus={currentStatus}
            completedStatuses={completedStatuses}
            isProcessing={isProcessing}
            onBuyAgain={handleBuyAgain}
            onClose={() => !isProcessing && setShowConfirmation(false)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-primary/10 glow-primary">
              <PhoneCall className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold font-heading text-foreground">Buy Airtime</h1>
          </div>
          <p className="text-muted-foreground ml-[52px]">
            Top up any Ghana number instantly
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Flow */}
          <div className="lg:col-span-2 space-y-8">
            {/* Step 1 — Network */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <StepHeader step={1} title="Choose Network" />
              <div className="grid grid-cols-3 gap-4 mt-4">
                {networks.map((net) => {
                  const colors = networkColorMap[net.code];
                  const selected = selectedNetwork === net.code;
                  return (
                    <motion.button
                      key={net.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleNetworkSelect(net.code)}
                      className={cn(
                        "relative p-5 rounded-2xl border-2 transition-all duration-300 cursor-pointer text-center",
                        selected
                          ? "border-primary glow-primary bg-primary/5"
                          : "border-border bg-card hover:bg-card/80"
                      )}
                    >
                      <div
                        className={cn(
                          "w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center text-xl font-bold transition-all",
                          colors.bg,
                          colors.text
                        )}
                      >
                        {net.code === "MTN" ? "M" : net.code === "TELECEL" ? "T" : "AT"}
                      </div>
                      <p className="font-semibold text-foreground">{net.name}</p>
                      {selected && (
                        <motion.div
                          layoutId="airtime-network-check"
                          className="absolute top-3 right-3"
                        >
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>

            {/* Step 2 — Phone Number */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <StepHeader step={2} title="Enter Phone Number" />
              <div className="mt-4 space-y-3">
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 flex items-center pl-4 pointer-events-none">
                    <span className="text-sm font-medium text-muted-foreground mr-1">🇬🇭</span>
                    <span className="text-sm font-medium text-muted-foreground">+233</span>
                  </div>
                  <Input
                    type="tel"
                    placeholder="024 XXX XXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className={cn(
                      "h-14 pl-24 text-lg rounded-xl bg-card border-border focus:border-primary",
                      phone.length > 0 && !phoneValid && "border-destructive focus:border-destructive"
                    )}
                  />
                  {phoneValid && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    </motion.div>
                  )}
                </div>
                {phone.length > 0 && !phoneValid && (
                  <p className="text-xs text-destructive pl-1">
                    Enter a valid 10-digit Ghana number (e.g. 0241234567)
                  </p>
                )}

                {savedNumbers.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="text-xs text-muted-foreground self-center mr-1">Saved:</span>
                    {savedNumbers.map((sn) => (
                      <motion.button
                        key={sn.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSavedNumber(sn.phone, sn.network_code)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                          phone === sn.phone
                            ? "bg-primary/10 border-primary text-primary"
                            : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                        )}
                      >
                        <Phone className="w-3 h-3 inline mr-1.5" />
                        {sn.label} · {formatPhone(sn.phone)}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </motion.section>

            {/* Step 3 — Amount */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <StepHeader step={3} title="Enter Amount" />
              <div className="mt-4 space-y-5">
                {/* Amount Input with +/- controls */}
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => adjustAmount(-1)}
                    disabled={amountNum <= 1}
                    className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-foreground hover:bg-surface-elevated transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Minus className="w-5 h-5" />
                  </motion.button>

                  <div className="relative flex-1">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground">
                      ₵
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      step={0.5}
                      value={amount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      placeholder="0.00"
                      className={cn(
                        "w-full h-16 pl-12 pr-4 text-3xl font-bold text-center rounded-xl bg-card border-2 border-border text-foreground outline-none transition-all",
                        "focus:border-primary focus:ring-2 focus:ring-primary/20",
                        "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                        amountNum > 500 && "border-destructive"
                      )}
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => adjustAmount(1)}
                    disabled={amountNum >= 500}
                    className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-foreground hover:bg-surface-elevated transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Plus className="w-5 h-5" />
                  </motion.button>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  Min ₵1.00 — Max ₵500.00
                </p>

                {/* Quick Select */}
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Quick select</p>
                  <div className="flex flex-wrap gap-2">
                    {quickAmounts.map((qa) => {
                      const selected = amount === qa;
                      return (
                        <motion.button
                          key={qa}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setAmount(qa)}
                          className={cn(
                            "px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 cursor-pointer",
                            selected
                              ? "border-primary bg-primary/10 text-primary glow-primary"
                              : "border-border bg-card text-foreground hover:border-primary/30"
                          )}
                        >
                          {formatCurrency(qa)}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Step 4 — Payment Method */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <StepHeader step={4} title="Payment Method" />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {([
                  {
                    id: "WALLET" as PaymentMethod,
                    label: "Wallet",
                    sub: formatCurrency(mockWalletBalance),
                    icon: Wallet,
                  },
                  {
                    id: "MOOLRE" as PaymentMethod,
                    label: "Mobile Money",
                    sub: "Moolre",
                    icon: Smartphone,
                  },
                  {
                    id: "PAYSTACK" as PaymentMethod,
                    label: "Card",
                    sub: "Paystack",
                    icon: CreditCard,
                  },
                ] as const).map((method) => {
                  const selected = paymentMethod === method.id;
                  const Icon = method.icon;
                  const insufficientWallet =
                    method.id === "WALLET" && amountValid && amountNum > mockWalletBalance;
                  return (
                    <motion.button
                      key={method.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => !insufficientWallet && setPaymentMethod(method.id)}
                      className={cn(
                        "relative p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer",
                        selected
                          ? "border-primary glow-primary bg-primary/5"
                          : "border-border bg-card hover:border-primary/30",
                        insufficientWallet && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-6 h-6 mb-2",
                          selected ? "text-primary" : "text-muted-foreground"
                        )}
                      />
                      <p className="font-semibold text-foreground">{method.label}</p>
                      <p className="text-sm text-muted-foreground">{method.sub}</p>
                      {insufficientWallet && (
                        <p className="text-xs text-destructive mt-1">Insufficient</p>
                      )}
                      {selected && (
                        <motion.div layoutId="airtime-payment-check" className="absolute top-3 right-3">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>

            {/* Submit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                size="lg"
                disabled={!canSubmit || isProcessing}
                onClick={handlePay}
                className={cn(
                  "w-full h-14 text-lg font-semibold rounded-xl transition-all duration-300",
                  canSubmit
                    ? "bg-primary hover:bg-primary/90 glow-primary"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    Send {amountValid ? formatCurrency(amountNum) : ""} Airtime
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> Secure Payment
                </span>
                <span className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" /> Instant Delivery
                </span>
              </div>
            </motion.div>
          </div>

          {/* Sidebar — Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-8"
            >
              <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
                <h3 className="font-semibold text-lg text-foreground">
                  <span className="text-gradient">Order Summary</span>
                </h3>
                <div className="space-y-4">
                  <SummaryRow
                    label="Network"
                    value={
                      selectedNetwork
                        ? networks.find((n) => n.code === selectedNetwork)?.name ?? "—"
                        : "—"
                    }
                    active={!!selectedNetwork}
                  />
                  <SummaryRow
                    label="Phone"
                    value={phoneValid ? formatPhone(phone) : "—"}
                    active={phoneValid}
                  />
                  <SummaryRow
                    label="Product"
                    value={amountValid ? `₵${amountNum.toFixed(2)} Airtime` : "—"}
                    active={amountValid}
                  />
                  <SummaryRow
                    label="Payment"
                    value={
                      paymentMethod === "WALLET"
                        ? "Wallet"
                        : paymentMethod === "MOOLRE"
                        ? "Mobile Money"
                        : paymentMethod === "PAYSTACK"
                        ? "Card (Paystack)"
                        : "—"
                    }
                    active={!!paymentMethod}
                  />
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground font-medium">Total</span>
                      <span className="text-2xl font-bold text-gradient">
                        {amountValid ? formatCurrency(amountNum) : "₵0.00"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-border bg-card/50 p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">100% Secure</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Your payment is encrypted and processed through PCI-compliant providers.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Subcomponents ──────────────────────────────────────────── */

function StepHeader({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">
        {step}
      </span>
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  active,
}: {
  label: string;
  value: string;
  active: boolean;
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span
        className={cn(
          "text-sm font-medium transition-colors",
          active ? "text-foreground" : "text-muted-foreground/50"
        )}
      >
        {value}
      </span>
    </div>
  );
}

function ConfirmationOverlay({
  txRef,
  network,
  phone,
  amount,
  paymentMethod,
  currentStatus,
  completedStatuses,
  isProcessing,
  onBuyAgain,
  onClose,
}: {
  txRef: string;
  network: NetworkCode;
  phone: string;
  amount: number;
  paymentMethod: PaymentMethod;
  currentStatus: TransactionStatus | null;
  completedStatuses: TransactionStatus[];
  isProcessing: boolean;
  onBuyAgain: () => void;
  onClose: () => void;
}) {
  const allDone = completedStatuses.includes("DELIVERED");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-2xl"
      >
        {!isProcessing && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="text-center mb-6">
          <AnimatePresence mode="wait">
            {allDone ? (
              <motion.div
                key="success"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4 glow-success"
              >
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </motion.div>
            ) : (
              <motion.div
                key="processing"
                className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4"
              >
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
              </motion.div>
            )}
          </AnimatePresence>
          <h3 className="text-xl font-bold text-foreground">
            {allDone ? "Airtime Delivered!" : "Processing..."}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Ref: <span className="font-mono text-foreground">{txRef}</span>
          </p>
        </div>

        {/* Status Timeline */}
        <div className="space-y-0 mb-6">
          {statusTimeline.map((status, idx) => {
            const completed = completedStatuses.includes(status);
            const isCurrent = currentStatus === status && !allDone;
            return (
              <div key={status} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={completed ? { scale: 1 } : { scale: 0.6 }}
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0",
                      completed
                        ? "bg-emerald-500 text-white"
                        : isCurrent
                        ? "bg-primary/20 border-2 border-primary"
                        : "bg-muted border border-border"
                    )}
                  >
                    {completed ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : isCurrent ? (
                      <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                    )}
                  </motion.div>
                  {idx < statusTimeline.length - 1 && (
                    <div
                      className={cn(
                        "w-0.5 h-6 transition-all",
                        completed ? "bg-emerald-500" : "bg-border"
                      )}
                    />
                  )}
                </div>
                <div className="pt-0.5">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      completed ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {statusLabels[status]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transaction Details */}
        <div className="rounded-xl bg-surface p-4 space-y-2 mb-6 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Network</span>
            <span className="text-foreground font-medium">
              {networks.find((n) => n.code === network)?.name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Phone</span>
            <span className="text-foreground font-medium">{formatPhone(phone)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Product</span>
            <span className="text-foreground font-medium">Airtime</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2">
            <span className="text-muted-foreground font-medium">Amount</span>
            <span className="text-primary font-bold text-base">{formatCurrency(amount)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="rounded-xl h-11" onClick={onClose}>
                <Download className="w-4 h-4 mr-2" />
                Receipt
              </Button>
              <Button
                variant="outline"
                className="rounded-xl h-11 text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/10"
                onClick={() =>
                  window.open(
                    `https://wa.me/?text=${encodeURIComponent(
                      `I just sent ${formatCurrency(amount)} airtime to ${formatPhone(phone)} via DataHub GH! Ref: ${txRef}`
                    )}`,
                    "_blank"
                  )
                }
              >
                <Share2 className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </div>
            <Button
              onClick={onBuyAgain}
              className="w-full rounded-xl h-12 bg-primary hover:bg-primary/90 text-base font-semibold"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Buy Again
            </Button>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
