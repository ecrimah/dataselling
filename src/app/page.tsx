import { Hero } from "@/components/home/hero";
import { QuickBuyWidget } from "@/components/home/quick-buy-widget";
import { SmartBundles } from "@/components/home/smart-bundles";
import { TrustPillars } from "@/components/home/trust-pillars";
import { Testimonials } from "@/components/home/testimonials";
import { ReferralCTA } from "@/components/home/referral-cta";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="quick-buy" className="relative py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-3">
              Buy Data <span className="text-gradient">Right Now</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Select your network, enter the number, pick a bundle, and pay —
              all in under 60 seconds.
            </p>
          </div>
          <QuickBuyWidget />
        </div>
      </section>

      <SmartBundles />
      <TrustPillars />
      <Testimonials />
      <ReferralCTA />
    </>
  );
}
