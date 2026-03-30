"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const trustBadges = [
  { icon: "⚡", label: "Instant delivery" },
  { icon: "🔒", label: "Secure payments" },
  { icon: "📱", label: "24/7 available" },
];

const networkBadges = [
  { name: "MTN", colorVar: "var(--color-mtn)" },
  { name: "Telecel", colorVar: "var(--color-telecel)" },
  { name: "AirtelTigo", colorVar: "var(--color-airteltigo)" },
];

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Grid background */}
      <div className="bg-grid absolute inset-0 opacity-40" />

      {/* Radial glow – top-right */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -top-16 right-24 h-[300px] w-[300px] rounded-full bg-info/8 blur-[80px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center"
        >
          {/* Pill badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Ghana&apos;s #1 Data Vendor
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="font-heading text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl"
          >
            Buy Data in Seconds —<br />
            Delivered{" "}
            <span className="text-gradient">Instantly.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            custom={2}
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl"
          >
            MTN &bull; Telecel &bull; AirtelTigo — fast, reliable, transparent
            pricing.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={3}
            variants={fadeUp}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Button asChild size="lg" className="glow-primary gap-2 px-8 text-base">
              <Link href="/buy">
                Buy Data
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 px-8 text-base">
              <Link href="/pricing">
                Check Pricing
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Trust row */}
          <motion.div
            custom={4}
            variants={fadeUp}
            className="mt-14 flex flex-wrap items-center justify-center gap-6"
          >
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <span className="text-base">{badge.icon}</span>
                {badge.label}
              </div>
            ))}
          </motion.div>

          {/* Network logos row */}
          <motion.div
            custom={5}
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {networkBadges.map((net) => (
              <span
                key={net.name}
                className="rounded-md px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: `color-mix(in srgb, ${net.colorVar} 15%, transparent)`,
                  color: net.colorVar,
                  border: `1px solid color-mix(in srgb, ${net.colorVar} 25%, transparent)`,
                }}
              >
                {net.name}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
