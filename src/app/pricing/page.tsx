"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tag,
  Sparkles,
  Calculator,
  ArrowRight,
  Info,
  TrendingUp,
  Star,
  Zap,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { networks, bundles, recommendByBudget } from "@/lib/mock-data";
import type { Bundle, NetworkCode } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function getBundlesByNetwork(code: NetworkCode) {
  return bundles
    .filter((b) => b.network_code === code && b.is_active)
    .sort((a, b) => a.size_mb - b.size_mb);
}

function getValuePerCedi(bundle: Bundle) {
  return bundle.size_mb / bundle.price;
}

const networkMeta: Record<NetworkCode, { color: string; bg: string }> = {
  MTN: { color: "text-mtn", bg: "bg-mtn/10" },
  TELECEL: { color: "text-telecel", bg: "bg-telecel/10" },
  AIRTELTIGO: { color: "text-airteltigo", bg: "bg-airteltigo/10" },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.4, ease: "easeOut" as const },
  }),
};

export default function PricingPage() {
  const [budget, setBudget] = useState("");
  const [activeTab, setActiveTab] = useState<string>("MTN");

  const budgetNum = parseFloat(budget);
  const recommendations = useMemo(() => {
    if (!budgetNum || budgetNum <= 0) return [];
    return recommendByBudget(budgetNum);
  }, [budgetNum]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-info/5 rounded-full blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-4xl mx-auto text-center"
        >
          <Badge className="mb-4 px-3 py-1 gap-1.5">
            <Tag className="h-3.5 w-3.5" />
            No hidden fees
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-4">
            Transparent <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            No hidden fees. No surprises. What you see is what you pay.
          </p>
        </motion.div>
      </section>

      {/* Network Tabs + Bundle Tables */}
      <section className="relative px-4 pb-16">
        <div className="max-w-5xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="flex justify-center mb-8">
              <TabsList className="h-12 p-1.5 glass">
                {networks.map((net) => (
                  <TabsTrigger
                    key={net.code}
                    value={net.code}
                    className="px-6 h-9 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {net.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              {networks.map((net) => (
                <TabsContent key={net.code} value={net.code}>
                  <motion.div
                    key={net.code}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Card className="glass overflow-hidden">
                      <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2">
                          <div
                            className={cn(
                              "w-3 h-3 rounded-full",
                              net.code === "MTN" && "bg-mtn",
                              net.code === "TELECEL" && "bg-telecel",
                              net.code === "AIRTELTIGO" && "bg-airteltigo"
                            )}
                          />
                          {net.name} Bundles
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        {/* Table Header */}
                        <div className="grid grid-cols-5 gap-4 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border bg-muted/30">
                          <div>Bundle</div>
                          <div className="text-center">Size</div>
                          <div className="text-center">Price</div>
                          <div className="text-center">Validity</div>
                          <div className="text-right">Value</div>
                        </div>

                        {/* Rows */}
                        {getBundlesByNetwork(net.code as NetworkCode).map(
                          (bundle, idx) => (
                            <motion.div
                              key={bundle.id}
                              custom={idx}
                              initial="hidden"
                              animate="visible"
                              variants={fadeUp}
                              className={cn(
                                "grid grid-cols-5 gap-4 px-6 py-4 items-center border-b border-border/50 transition-colors hover:bg-muted/20",
                                bundle.popular && "bg-primary/5"
                              )}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="font-medium text-foreground truncate">
                                  {bundle.name}
                                </span>
                                {bundle.popular && (
                                  <Badge
                                    variant="default"
                                    className="text-[10px] px-1.5 py-0 shrink-0"
                                  >
                                    <Star className="h-2.5 w-2.5 mr-0.5" />
                                    Popular
                                  </Badge>
                                )}
                              </div>
                              <div className="text-center font-semibold text-foreground">
                                {bundle.size_label}
                              </div>
                              <div className="text-center">
                                <span className="font-bold text-primary text-lg">
                                  {formatCurrency(bundle.price)}
                                </span>
                              </div>
                              <div className="text-center text-muted-foreground">
                                {bundle.validity}
                              </div>
                              <div className="text-right text-sm text-muted-foreground">
                                {getValuePerCedi(bundle).toFixed(0)} MB/₵
                              </div>
                            </motion.div>
                          )
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              ))}
            </AnimatePresence>
          </Tabs>
        </div>
      </section>

      {/* Best Value Calculator */}
      <section className="relative px-4 pb-20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glass glow-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Calculator className="h-5 w-5 text-primary" />
                  Best Value Calculator
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Enter your budget and we&apos;ll find the best bundles across
                  all networks, ranked by value.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                      ₵
                    </span>
                    <Input
                      type="number"
                      placeholder="Enter your budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="pl-8 h-12 text-lg"
                      min={0}
                      step={0.5}
                    />
                  </div>
                  <Button size="lg" className="gap-2 shrink-0">
                    <Sparkles className="h-4 w-4" />
                    Find Deals
                  </Button>
                </div>

                <AnimatePresence mode="wait">
                  {recommendations.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Top {recommendations.length} bundles for{" "}
                        {formatCurrency(budgetNum)}, ranked by value
                      </div>
                      {recommendations.map((bundle, idx) => {
                        const meta =
                          networkMeta[bundle.network_code] ?? networkMeta.MTN;
                        return (
                          <motion.div
                            key={bundle.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors"
                          >
                            {idx === 0 && (
                              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                <Zap className="h-4 w-4 text-primary" />
                              </div>
                            )}
                            {idx > 0 && (
                              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0">
                                {idx + 1}
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="font-semibold text-foreground">
                                  {bundle.name}
                                </span>
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    "text-[10px]",
                                    meta.color,
                                    meta.bg
                                  )}
                                >
                                  {bundle.network_code}
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {bundle.size_label} · {bundle.validity} ·{" "}
                                {getValuePerCedi(bundle).toFixed(0)} MB per ₵
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="font-bold text-primary text-lg">
                                {formatCurrency(bundle.price)}
                              </div>
                            </div>
                            <Button size="sm" variant="ghost" className="shrink-0">
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                {budgetNum > 0 && recommendations.length === 0 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-muted-foreground text-center py-4"
                  >
                    No bundles found within this budget. Try increasing your
                    amount.
                  </motion.p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Bottom Note */}
      <section className="px-4 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground">
            <Info className="h-4 w-4 text-primary" />
            Prices are inclusive. No extra charges.
          </div>
        </motion.div>
      </section>
    </div>
  );
}
