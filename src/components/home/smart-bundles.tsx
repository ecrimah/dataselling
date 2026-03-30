"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Laptop, TrendingUp, Play, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn, formatCurrency } from "@/lib/utils";
import { getSmartRecommendations, recommendByBudget } from "@/lib/mock-data";
import type { Bundle, SmartRecommendation } from "@/lib/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Laptop,
  TrendingUp,
  Play,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function SmartBundles() {
  const recommendations = getSmartRecommendations();
  const [budgetInput, setBudgetInput] = useState("");

  const budgetResults = useMemo(() => {
    const val = parseFloat(budgetInput);
    if (isNaN(val) || val <= 0) return [];
    return recommendByBudget(val);
  }, [budgetInput]);

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Smart <span className="text-gradient">Recommendations</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Find the perfect bundle for your needs
          </p>
        </motion.div>

        {/* Recommendation cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {recommendations.map((rec: SmartRecommendation) => {
            const Icon = iconMap[rec.icon] ?? TrendingUp;
            return (
              <motion.div
                key={rec.category}
                variants={cardVariants}
                className="glass-light group rounded-2xl p-5 transition-all hover:glow-primary"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading text-sm font-bold">
                  {rec.category}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {rec.description}
                </p>

                <div className="mt-4 space-y-2">
                  {rec.bundles.map((b: Bundle) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between rounded-lg bg-surface/60 px-3 py-2"
                    >
                      <div>
                        <span className="text-xs font-semibold">
                          {b.size_label}
                        </span>
                        <span className="ml-1.5 text-[10px] text-muted-foreground">
                          {b.network_code}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-primary">
                        {formatCurrency(b.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Budget finder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-14 max-w-md"
        >
          <div className="glass rounded-2xl p-6">
            <h3 className="mb-1 font-heading text-sm font-bold">
              Budget Finder
            </h3>
            <p className="mb-4 text-xs text-muted-foreground">
              Enter your budget and we&apos;ll find the best bundles
            </p>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="number"
                placeholder="Enter your budget ₵"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                className="pl-9"
                min={0}
                step={0.5}
              />
            </div>

            {budgetResults.length > 0 && (
              <div className="mt-4 space-y-2">
                {budgetResults.map((b: Bundle) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between rounded-lg bg-surface/60 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            b.network_code === "MTN"
                              ? "var(--color-mtn)"
                              : b.network_code === "TELECEL"
                                ? "var(--color-telecel)"
                                : "var(--color-airteltigo)",
                        }}
                      />
                      <span className="text-xs font-semibold">
                        {b.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-primary">
                        {formatCurrency(b.price)}
                      </span>
                      <span className="ml-2 text-[10px] text-muted-foreground">
                        {b.validity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {budgetInput && parseFloat(budgetInput) > 0 && budgetResults.length === 0 && (
              <p className="mt-4 text-center text-xs text-muted-foreground">
                No bundles found within this budget. Try a higher amount.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
