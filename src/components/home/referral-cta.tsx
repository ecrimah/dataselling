"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gift, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Gift, label: "earned", value: "₵245" },
  { icon: Users, label: "referrals", value: "23" },
];

export function ReferralCTA() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* Background layers */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-card to-info/10" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-info/8 blur-[60px]" />

          <div className="relative flex flex-col items-center px-6 py-14 text-center sm:px-12 sm:py-16">
            {/* Icon */}
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15">
              <Gift className="h-7 w-7 text-primary" />
            </div>

            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Earn While You{" "}
              <span className="text-gradient">Share</span>
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              Refer friends and earn 10% commission on every purchase they make
            </p>

            {/* Stats */}
            <div className="mt-8 flex gap-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass-light flex items-center gap-3 rounded-xl px-5 py-3"
                >
                  <s.icon className="h-4 w-4 text-primary" />
                  <div className="text-left">
                    <p className="text-lg font-bold">{s.value}</p>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button
              asChild
              size="lg"
              className="mt-8 glow-primary gap-2 px-8 text-base"
            >
              <Link href="/referrals">
                Start Earning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
