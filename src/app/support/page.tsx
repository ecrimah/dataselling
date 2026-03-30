"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MessageCircle,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  Circle,
  HelpCircle,
  Headphones,
  Wifi,
  CreditCard,
  Bell,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { faqs } from "@/lib/mock-data";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const contactOptions = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat with us on WhatsApp for instant support",
    action: "Open WhatsApp",
    href: "https://wa.me/233XXXXXXXXX",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: Mail,
    title: "Email",
    description: "Send us an email and we'll respond within 24 hours",
    action: "Send Email",
    href: "mailto:support@datahubgh.com",
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    icon: Phone,
    title: "Phone",
    description: "Call us directly during business hours (8am–6pm GMT)",
    action: "Call Now",
    href: "tel:+233XXXXXXXXX",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
];

const systemServices = [
  { name: "Payments", icon: CreditCard, status: "operational" as const },
  { name: "Data Delivery", icon: Wifi, status: "operational" as const },
  { name: "SMS Notifications", icon: Bell, status: "operational" as const },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    console.log("Support ticket:", { subject, message });
    setSubmitted(true);
    setSubject("");
    setMessage("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-20 right-1/3 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
            <Headphones className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-4">
            How can we <span className="text-gradient">help?</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Search our knowledge base or get in touch with our support team.
          </p>

          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-13 text-base glass"
            />
          </div>
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="relative px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-bold font-heading">
                Frequently Asked Questions
              </h2>
            </div>

            <Card className="glass">
              <CardContent className="p-6">
                {filteredFaqs.length > 0 ? (
                  <Accordion type="single" collapsible className="w-full">
                    {filteredFaqs.map((faq, idx) => (
                      <AccordionItem key={idx} value={`faq-${idx}`}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Search className="h-8 w-8 mx-auto mb-3 opacity-40" />
                    <p>No results found for &quot;{searchQuery}&quot;</p>
                    <p className="text-sm mt-1">
                      Try a different search or contact support below.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="relative px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <h2 className="text-2xl font-bold font-heading">Get in Touch</h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {contactOptions.map((option) => (
              <motion.div key={option.title} variants={fadeUp}>
                <Card className="glass h-full hover:border-primary/30 transition-colors">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                        option.bgColor
                      )}
                    >
                      <option.icon className={cn("h-6 w-6", option.color)} />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-1">
                      {option.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">
                      {option.description}
                    </p>
                    <Button variant="outline" className="w-full gap-2" asChild>
                      <a href={option.href} target="_blank" rel="noopener noreferrer">
                        {option.action}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Create Ticket */}
      <section className="relative px-4 pb-16">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glass glow-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5 text-primary" />
                  Create a Support Ticket
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Describe your issue and we&apos;ll get back to you as soon as
                  possible.
                </p>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      Ticket Submitted!
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      We&apos;ll review your request and respond within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleTicketSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Subject
                      </label>
                      <Input
                        placeholder="Brief description of your issue"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Message
                      </label>
                      <textarea
                        placeholder="Provide as much detail as possible..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows={5}
                        className="flex w-full rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background resize-none"
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full gap-2">
                      <Send className="h-4 w-4" />
                      Submit Ticket
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* System Status */}
      <section className="relative px-4 pb-20">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>System Status</span>
                  <Badge variant="success" className="gap-1.5">
                    <Circle className="h-2 w-2 fill-current" />
                    All systems operational
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-0">
                {systemServices.map((service, idx) => (
                  <div
                    key={service.name}
                    className={cn(
                      "flex items-center justify-between py-3",
                      idx < systemServices.length - 1 && "border-b border-border/50"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <service.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">
                        {service.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow" />
                      <span className="text-xs text-emerald-400 font-medium">
                        Operational
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
