"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Globe, Zap, Layers, Lock } from "lucide-react";
import { XPayLogo } from "@/components/brand/XPayLogo";
import {
  VisaLogo,
  MastercardLogo,
  AmexLogo,
  EloLogo,
  DiscoverLogo,
  ApplePayLogo,
  GooglePayLogo,
  PixLogo,
  MbWayLogo,
  MultibancoLogo,
  SepaLogo,
  KlarnaLogo,
} from "@/components/checkout/PaymentMethodLogos";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 dark:bg-zinc-950 text-foreground relative overflow-hidden">
      {/* Subtle emerald/lime ambient highlight */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full opacity-25 dark:opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(132,204,22,0.32) 0%, rgba(16,185,129,0.16) 50%, transparent 75%)",
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <XPayLogo variant="full" size="sm" />
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <Lock className="h-3.5 w-3.5" />
            <span>256-bit TLS · PCI-DSS</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8 sm:space-y-10 py-12 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-5"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-emerald-700 dark:text-lime-400 uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07]">
              <Zap className="h-3 w-3" />
              Global Payment Orchestration
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-foreground tracking-tight leading-[1.12]">
              Secure Checkout
              <br />
              <span className="bg-gradient-to-r from-emerald-600 via-lime-600 to-emerald-500 dark:from-lime-300 dark:via-emerald-400 dark:to-lime-400 bg-clip-text text-transparent">
                Powered by XPay Expert
              </span>
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Fast, trustworthy, multi-gateway checkout engineered for global conversion.
              Smart routing across cards, wallets, and instant local payment rails.
            </p>
          </motion.div>

          {/* Supported payment methods showcase */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="rounded-2xl border border-border/60 bg-card/90 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.22)] px-5 py-5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Supported Payment Rails
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {[
                { key: "visa", el: <VisaLogo className="h-3.5" /> },
                { key: "mc", el: <MastercardLogo className="h-4" /> },
                { key: "amex", el: <AmexLogo className="h-4" /> },
                { key: "elo", el: <EloLogo className="h-3.5" /> },
                { key: "discover", el: <DiscoverLogo className="h-3.5" /> },
                { key: "applepay", el: <ApplePayLogo className="h-5" /> },
                { key: "gpay", el: <GooglePayLogo className="h-5" /> },
                { key: "pix", el: <PixLogo className="h-4" /> },
                { key: "mbway", el: <MbWayLogo className="h-4" /> },
                { key: "multibanco", el: <MultibancoLogo className="h-5" /> },
                { key: "sepa", el: <SepaLogo className="h-4" /> },
                { key: "klarna", el: <KlarnaLogo className="h-4" /> },
              ].map((item) => (
                <div
                  key={item.key}
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-border/60 bg-white dark:bg-zinc-900 px-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                >
                  {item.el}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {[
              {
                icon: Zap,
                title: "Smart Routing",
                desc: "Automatic gateway orchestration by currency, country, and merchant configuration.",
              },
              {
                icon: Globe,
                title: "Local & Global",
                desc: "Cards, Apple Pay, Google Pay, PIX, MB WAY, Multibanco, SEPA, and Klarna.",
              },
              {
                icon: Layers,
                title: "Hosted & Embedded",
                desc: "Full hosted checkout or drop-in iframe embed with real-time payment confirmation.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-border/60 bg-card/90 p-5 text-left space-y-3 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.2)] hover:border-emerald-500/35 transition-colors duration-200"
              >
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <feature.icon className="h-5 w-5 text-emerald-600 dark:text-lime-400" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Session hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.28, duration: 0.5 }}
          >
            <p className="text-xs text-muted-foreground">
              Open a session via{" "}
              <code className="rounded-md border border-border/60 bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground">
                /pay/:sessionId
              </code>{" "}
              or embed via{" "}
              <code className="rounded-md border border-border/60 bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground">
                /embed/:sessionId
              </code>
            </p>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-auto border-t border-border/50 bg-background/70 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>Powered by</span>
            <XPayLogo variant="compact" size="xs" animated={false} />
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground/80">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-lime-400" />
            <span>PCI-DSS Level 1 via Stripe · 256-bit TLS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
