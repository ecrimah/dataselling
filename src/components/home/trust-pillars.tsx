"use client";

import { motion } from "framer-motion";
import { Zap, Eye, Shield, Headphones } from "lucide-react";

const pillars = [
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Data delivered in under 30 seconds, every time",
  },
  {
    icon: Eye,
    title: "Transparent Pricing",
    description: "No hidden fees. What you see is what you pay",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Bank-grade encryption for every transaction",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "WhatsApp + in-app support whenever you need it",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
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

export function TrustPillars() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Why Choose <span className="text-gradient">DataHub</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Trusted by thousands of customers across Ghana
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={cardVariants}
              className="glass-light group rounded-2xl p-6 text-center transition-all hover:glow-primary"
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <pillar.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-base font-bold">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
