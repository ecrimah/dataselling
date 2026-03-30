"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  CheckCircle2,
  CreditCard,
  Wallet,
  ChevronLeft,
  Star,
  Copy,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatCurrency, generateTxRef, getNetworkColor } from "@/lib/utils";
import {
  networks,
  getBundlesForNetwork,
  savedNumbers,
} from "@/lib/mock-data";
import type { NetworkCode, Bundle, SavedNumber } from "@/lib/types";

const TOTAL_STEPS = 5;

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
  }),
};

function StepDots({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-2 pb-2">
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-2 rounded-full transition-all duration-300",
            i === current
              ? "w-6 bg-primary"
              : i < current
                ? "w-2 bg-primary/50"
                : "w-2 bg-border"
          )}
        />
      ))}
    </div>
  );
}

export function QuickBuyWidget() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkCode | null>(null);
  const [phone, setPhone] = useState("");
  const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"MOMO" | "WALLET">("MOMO");
  const [txRef] = useState(generateTxRef);

  const goTo = useCallback(
    (target: number) => {
      setDirection(target > step ? 1 : -1);
      setStep(target);
    },
    [step]
  );

  const back = () => goTo(step - 1);

  const selectNetwork = (code: NetworkCode) => {
    setSelectedNetwork(code);
    setSelectedBundle(null);
    goTo(1);
  };

  const selectPhone = (p: string) => {
    setPhone(p);
    goTo(2);
  };

  const selectBundle = (b: Bundle) => {
    setSelectedBundle(b);
    goTo(3);
  };

  const confirm = () => goTo(4);

  const reset = () => {
    setSelectedNetwork(null);
    setPhone("");
    setSelectedBundle(null);
    setStep(0);
    setDirection(-1);
  };

  const availableBundles = selectedNetwork
    ? getBundlesForNetwork(selectedNetwork)
    : [];

  const networkName =
    networks.find((n) => n.code === selectedNetwork)?.name ?? "";

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Quick <span className="text-gradient">Buy</span>
          </h2>
          <p className="mt-2 text-muted-foreground">
            Purchase data in under 60 seconds
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-2xl p-6"
        >
          <StepDots current={step} />

          <div className="relative mt-4 min-h-[320px] overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              {/* Step 0 — Select network */}
              {step === 0 && (
                <motion.div
                  key="step0"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <p className="mb-4 text-sm font-medium text-muted-foreground">
                    Choose your network
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {networks.map((net) => {
                      const color = getNetworkColor(net.code);
                      return (
                        <button
                          key={net.id}
                          onClick={() => selectNetwork(net.code)}
                          className="glass-light group flex flex-col items-center gap-3 rounded-xl p-5 transition-all hover:scale-[1.03]"
                          style={{
                            borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
                          }}
                        >
                          <div
                            className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold"
                            style={{
                              backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`,
                              color,
                            }}
                          >
                            {net.code.charAt(0)}
                          </div>
                          <span className="text-sm font-semibold">{net.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 1 — Phone number */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <button
                    onClick={back}
                    className="mb-4 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                  <p className="mb-4 text-sm font-medium text-muted-foreground">
                    Enter phone number
                  </p>
                  <div className="flex gap-2">
                    <Input
                      placeholder="024 XXX XXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1"
                      maxLength={10}
                    />
                    <Button
                      onClick={() => phone.length >= 10 && goTo(2)}
                      disabled={phone.length < 10}
                    >
                      Next
                    </Button>
                  </div>

                  {savedNumbers.filter(
                    (s) => s.network_code === selectedNetwork
                  ).length > 0 && (
                    <div className="mt-5">
                      <p className="mb-2 text-xs text-muted-foreground">
                        Saved numbers
                      </p>
                      <div className="space-y-2">
                        {savedNumbers
                          .filter((s) => s.network_code === selectedNetwork)
                          .map((sn: SavedNumber) => (
                            <button
                              key={sn.id}
                              onClick={() => selectPhone(sn.phone)}
                              className="glass-light flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-all hover:bg-surface-elevated"
                            >
                              <Smartphone className="h-4 w-4 text-primary" />
                              <div>
                                <p className="text-sm font-medium">{sn.label}</p>
                                <p className="text-xs text-muted-foreground">
                                  {sn.phone}
                                </p>
                              </div>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 2 — Choose bundle */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <button
                    onClick={back}
                    className="mb-4 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                  <p className="mb-4 text-sm font-medium text-muted-foreground">
                    Choose a bundle
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 max-h-[260px] overflow-y-auto pr-1">
                    {availableBundles.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => selectBundle(b)}
                        className={cn(
                          "glass-light relative flex flex-col rounded-xl p-4 text-left transition-all hover:scale-[1.02]",
                          b.popular && "ring-1 ring-primary/40"
                        )}
                      >
                        {b.popular && (
                          <span className="absolute -top-2 right-2 flex items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary">
                            <Star className="h-2.5 w-2.5" /> Popular
                          </span>
                        )}
                        <span className="text-lg font-bold">{b.size_label}</span>
                        <span className="text-xs text-muted-foreground">
                          {b.validity}
                        </span>
                        <span className="mt-2 text-sm font-semibold text-primary">
                          {formatCurrency(b.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3 — Confirm */}
              {step === 3 && selectedBundle && (
                <motion.div
                  key="step3"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <button
                    onClick={back}
                    className="mb-4 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                  <p className="mb-4 text-sm font-medium text-muted-foreground">
                    Confirm purchase
                  </p>

                  <div className="glass-light space-y-3 rounded-xl p-4">
                    <Row label="Network" value={networkName} />
                    <Row label="Phone" value={phone} />
                    <Row label="Bundle" value={`${selectedBundle.size_label} — ${selectedBundle.validity}`} />
                    <div className="border-t border-border pt-3">
                      <Row
                        label="Total"
                        value={formatCurrency(selectedBundle.price)}
                        bold
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="mb-2 text-xs text-muted-foreground">
                      Payment method
                    </p>
                    <div className="flex gap-2">
                      {(
                        [
                          { key: "MOMO" as const, icon: CreditCard, label: "MoMo" },
                          { key: "WALLET" as const, icon: Wallet, label: "Wallet" },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.key}
                          onClick={() => setPaymentMethod(m.key)}
                          className={cn(
                            "glass-light flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-sm font-medium transition-all",
                            paymentMethod === m.key &&
                              "ring-1 ring-primary bg-primary/5"
                          )}
                        >
                          <m.icon className="h-4 w-4" />
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={confirm}
                    className="mt-6 w-full glow-primary"
                    size="lg"
                  >
                    Pay {formatCurrency(selectedBundle.price)}
                  </Button>
                </motion.div>
              )}

              {/* Step 4 — Success */}
              {step === 4 && selectedBundle && (
                <motion.div
                  key="step4"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 12,
                      delay: 0.2,
                    }}
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15"
                  >
                    <CheckCircle2 className="h-9 w-9 text-primary" />
                  </motion.div>

                  <h3 className="font-heading text-xl font-bold">
                    Purchase Successful!
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {selectedBundle.size_label} sent to {phone}
                  </p>

                  <div className="glass-light mt-5 w-full rounded-xl p-4 text-left">
                    <Row label="Transaction" value={txRef} />
                    <Row label="Network" value={networkName} />
                    <Row label="Amount" value={formatCurrency(selectedBundle.price)} />
                    <Row label="Status" value="Delivered ✓" highlight />
                  </div>

                  <div className="mt-5 flex gap-3">
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Copy className="h-3.5 w-3.5" />
                      Copy Receipt
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </Button>
                  </div>

                  <Button
                    onClick={reset}
                    className="mt-6 w-full"
                    variant="secondary"
                  >
                    Buy Again
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  bold,
  highlight,
}: {
  label: string;
  value: string;
  bold?: boolean;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span
        className={cn(
          "text-sm",
          bold && "font-bold text-foreground",
          highlight && "font-semibold text-primary"
        )}
      >
        {value}
      </span>
    </div>
  );
}
