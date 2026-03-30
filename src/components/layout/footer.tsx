import Link from "next/link";
import { Zap, Globe, Send, MessageCircle } from "lucide-react";

const quickLinks = [
  { href: "/buy-data", label: "Buy Data" },
  { href: "/buy-airtime", label: "Buy Airtime" },
  { href: "/pricing", label: "Pricing" },
  { href: "/wallet", label: "Wallet" },
];

const products = [
  { href: "/products/mtn", label: "MTN Data" },
  { href: "/products/telecel", label: "Telecel Data" },
  { href: "/products/airteltigo", label: "AirtelTigo Data" },
  { href: "/products/bundles", label: "Bundle Deals" },
];

const support = [
  { href: "/support", label: "Help Center" },
  { href: "/support/faq", label: "FAQs" },
  { href: "/support/contact", label: "Contact Us" },
  { href: "/support/status", label: "Service Status" },
];

const legal = [
  { href: "/legal/terms", label: "Terms of Service" },
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/refund", label: "Refund Policy" },
  { href: "/legal/cookies", label: "Cookie Policy" },
];

const socialLinks = [
  { href: "https://twitter.com/datahubgh", label: "Twitter", icon: Globe },
  { href: "https://instagram.com/datahubgh", label: "Instagram", icon: Send },
  { href: "https://wa.me/233000000000", label: "WhatsApp", icon: MessageCircle },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xl font-bold tracking-tight font-heading">
                Data<span className="text-primary">Hub</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The fastest way to buy data in Ghana. Instant delivery, best
              prices, all networks.
            </p>
          </div>

          <FooterColumn title="Quick Links" links={quickLinks} />
          <FooterColumn title="Products" links={products} />
          <FooterColumn title="Support" links={support} />
          <FooterColumn title="Legal" links={legal} />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {year} DataHub GH. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
