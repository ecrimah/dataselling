"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  UserCheck,
  Wallet,
  Clock,
  Copy,
  Check,
  Share2,
  MessageCircle,
  Gift,
  UserPlus,
  ArrowRight,
  TrendingUp,
  Link2,
} from "lucide-react";
import { cn, formatCurrency, timeAgo } from "@/lib/utils";
import { mockReferralStats, mockReferrals } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stats = [
  {
    label: "Total Referrals",
    value: mockReferralStats.total_referrals,
    icon: Users,
    color: "text-primary",
    bg: "bg-primary/10",
    format: (v: number) => v.toString(),
  },
  {
    label: "Active Referrals",
    value: mockReferralStats.active_referrals,
    icon: UserCheck,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    format: (v: number) => v.toString(),
  },
  {
    label: "Total Earned",
    value: mockReferralStats.total_earned,
    icon: Wallet,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    format: (v: number) => formatCurrency(v),
  },
  {
    label: "Pending Payout",
    value: mockReferralStats.pending_payout,
    icon: Clock,
    color: "text-info",
    bg: "bg-info/10",
    format: (v: number) => formatCurrency(v),
  },
];

const steps = [
  {
    icon: Share2,
    title: "Share your code",
    description: "Send your unique referral code to friends and family",
  },
  {
    icon: UserPlus,
    title: "Friend signs up",
    description: "They create an account using your referral code",
  },
  {
    icon: Gift,
    title: "You earn 10%",
    description: "Get 10% commission on every purchase they make",
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export default function ReferralsPage() {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const copyToClipboard = async (text: string, type: "code" | "link") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "code") {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      } else {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      console.log("Failed to copy");
    }
  };

  const shareOnWhatsApp = () => {
    const message = encodeURIComponent(
      `Hey! Join DataHub GH using my referral code ${mockReferralStats.referral_code} and get the best data deals in Ghana. Sign up here: ${mockReferralStats.referral_link}`
    );
    window.open(`https://wa.me/?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-16 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-amber-500/5 rounded-full blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-4xl mx-auto text-center"
        >
          <Badge className="mb-4 px-3 py-1 gap-1.5">
            <Gift className="h-3.5 w-3.5" />
            Earn while you share
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-4">
            Referral <span className="text-gradient">Programme</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Invite friends, earn commissions. It&apos;s that simple.
          </p>
        </motion.div>
      </section>

      {/* Stats Cards */}
      <section className="relative px-4 pb-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <Card className="glass h-full">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        stat.bg
                      )}
                    >
                      <stat.icon className={cn("h-5 w-5", stat.color)} />
                    </div>
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground font-heading">
                    {stat.format(stat.value)}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Referral Code Section */}
      <section className="relative px-4 pb-16">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glass glow-primary">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Your Referral Code</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Code display */}
                <div className="flex items-center justify-center gap-3">
                  <div className="flex-1 max-w-xs bg-muted/50 border border-border rounded-xl px-6 py-4 text-center">
                    <span className="text-3xl md:text-4xl font-bold font-heading tracking-widest text-gradient">
                      {mockReferralStats.referral_code}
                    </span>
                  </div>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-14 w-14 shrink-0"
                    onClick={() =>
                      copyToClipboard(mockReferralStats.referral_code, "code")
                    }
                  >
                    {copiedCode ? (
                      <Check className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <Copy className="h-5 w-5" />
                    )}
                  </Button>
                </div>

                {/* Link display */}
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30 border border-border/50">
                  <Link2 className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="text-sm text-muted-foreground truncate flex-1">
                    {mockReferralStats.referral_link}
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="shrink-0 gap-1.5"
                    onClick={() =>
                      copyToClipboard(mockReferralStats.referral_link, "link")
                    }
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>

                {/* Share on WhatsApp */}
                <Button
                  size="lg"
                  className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
                  onClick={shareOnWhatsApp}
                >
                  <MessageCircle className="h-5 w-5" />
                  Share on WhatsApp
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold font-heading mb-2">
              How It Works
            </h2>
            <p className="text-muted-foreground">
              Three simple steps to start earning
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {steps.map((step, idx) => (
              <motion.div key={step.title} variants={fadeUp} className="relative">
                <Card className="glass h-full text-center hover:border-primary/30 transition-colors">
                  <CardContent className="p-6 pt-8">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 relative">
                      <step.icon className="h-7 w-7 text-primary" />
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </div>
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>

                {idx < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <ArrowRight className="h-5 w-5 text-primary/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Your Referrals List */}
      <section className="relative px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-heading flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Your Referrals
              </h2>
              <Badge variant="outline">
                {mockReferrals.length} referrals
              </Badge>
            </div>

            <Card className="glass overflow-hidden">
              {/* Table header */}
              <div className="hidden md:grid grid-cols-4 gap-4 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border bg-muted/30">
                <div>Name</div>
                <div className="text-center">Joined</div>
                <div className="text-center">Total Spent</div>
                <div className="text-right">Your Commission</div>
              </div>

              {/* Rows */}
              {mockReferrals.map((referral, idx) => (
                <motion.div
                  key={referral.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.3 }}
                  className={cn(
                    "px-6 py-4 border-b border-border/50 hover:bg-muted/20 transition-colors",
                    "md:grid md:grid-cols-4 md:gap-4 md:items-center"
                  )}
                >
                  {/* Mobile layout */}
                  <div className="md:hidden space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                          {referral.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">
                            {referral.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Joined {timeAgo(new Date(referral.joined_at))}
                          </div>
                        </div>
                      </div>
                      <Badge variant="success" className="text-xs">
                        {formatCurrency(referral.commission_earned)}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground pl-12">
                      <span>Total spent: {formatCurrency(referral.total_spent)}</span>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                      {referral.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <span className="font-medium text-foreground truncate">
                      {referral.name}
                    </span>
                  </div>
                  <div className="hidden md:block text-center text-sm text-muted-foreground">
                    {timeAgo(new Date(referral.joined_at))}
                  </div>
                  <div className="hidden md:block text-center font-medium text-foreground">
                    {formatCurrency(referral.total_spent)}
                  </div>
                  <div className="hidden md:flex justify-end">
                    <Badge variant="success">
                      {formatCurrency(referral.commission_earned)}
                    </Badge>
                  </div>
                </motion.div>
              ))}

              {/* Total row */}
              <div className="px-6 py-4 bg-muted/20 md:grid md:grid-cols-4 md:gap-4 md:items-center">
                <div className="font-semibold text-foreground">Total</div>
                <div className="hidden md:block" />
                <div className="hidden md:block text-center font-semibold text-foreground">
                  {formatCurrency(
                    mockReferrals.reduce((sum, r) => sum + r.total_spent, 0)
                  )}
                </div>
                <div className="md:text-right">
                  <span className="text-primary font-bold text-lg">
                    {formatCurrency(
                      mockReferrals.reduce(
                        (sum, r) => sum + r.commission_earned,
                        0
                      )
                    )}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1 md:hidden">
                    total earned
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
