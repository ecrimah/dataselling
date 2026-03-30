"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Zap,
  Wallet,
  ShoppingCart,
  Radio,
  CreditCard,
  ArrowRightLeft,
  HeadphonesIcon,
  LayoutDashboard,
  LogIn,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: "/buy-data", label: "Buy Data", icon: ShoppingCart },
  { href: "/buy-airtime", label: "Buy Airtime", icon: Radio },
  { href: "/pricing", label: "Pricing", icon: CreditCard },
  { href: "/transactions", label: "Transactions", icon: ArrowRightLeft },
  { href: "/wallet", label: "Wallet", icon: LayoutDashboard },
  { href: "/support", label: "Support", icon: HeadphonesIcon },
];

const sidebarVariants = {
  closed: { x: "-100%", transition: { type: "spring" as const, stiffness: 300, damping: 30 } },
  open: { x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 30 } },
};

const overlayVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

const listVariants = {
  open: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
  closed: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
};

const itemVariants = {
  closed: { x: -16, opacity: 0 },
  open: { x: 0, opacity: 1 },
};

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            key="mobile-overlay"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
          />

          {/* Sidebar */}
          <motion.div
            key="mobile-sidebar"
            variants={sidebarVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-card border-r border-border lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <Link href="/" onClick={onClose} className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
                  <Zap className="h-4 w-4 text-primary" />
                </div>
                <span className="text-lg font-bold tracking-tight font-heading">
                  Data<span className="text-primary">Hub</span>
                </span>
              </Link>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Wallet */}
            <div className="border-b border-border px-5 py-4">
              <div className="flex items-center gap-3 rounded-xl bg-surface-elevated px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15">
                  <Wallet className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Wallet Balance</p>
                  <p className="text-lg font-bold text-foreground">₵127.50</p>
                </div>
              </div>
            </div>

            {/* Nav Links */}
            <motion.nav
              variants={listVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex-1 overflow-y-auto px-3 py-4"
            >
              <ul className="space-y-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  const Icon = link.icon;
                  return (
                    <motion.li key={link.href} variants={itemVariants}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        {link.label}
                        {isActive && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>

            {/* Footer Actions */}
            <div className="space-y-2 border-t border-border p-4">
              <Link
                href="/login"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
              <Link
                href="/signup"
                onClick={onClose}
                className="flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 glow-primary"
              >
                Sign Up
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
