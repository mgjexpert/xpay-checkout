"use client";

import { motion } from "motion/react";
import { ShieldCheck, Globe, Zap, Layers, Lock } from "lucide-react";
import { XPayLogo } from "@/components/brand/XPayLogo";
import {
  VisaLogo,
  MastercardLogo,
  AmexLogo,
  ApplePayLogo,
  GooglePayLogo,
  PixLogo,
  MbWayLogo,
  MultibancoLogo,
  BizumLogo,
  KlarnaLogo,
} from "@/components/checkout/PaymentMethodLogos";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-zinc-950 text-slate-900 dark:text-zinc-100">
      <div className="h-[2px] w-full bg-emerald-600 shrink-0" />

      {/* Header */}
      <header className="border-b border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <XPayLogo variant="full" size="sm" />
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/30 px-3 py-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
            <Lock className="h-3.5 w-3.5" />
            <span>256-bit TLS · PCI-DSS</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8 sm:space-y-10 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-emerald-800 dark:text-emerald-300 uppercase tracking-[0.14em] px-3 py-1 rounded-md border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/30">
              <Zap className="h-3 w-3" />
              XPAY — Modern Financial Infrastructure
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-slate-950 dark:text-zinc-50 tracking-tight leading-[1.12]">
              Secure Hosted Checkout
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xl mx-auto">
              Institutional multi-gateway payment orchestration engineered for reliability,
              deterministic routing, and real-time settlement across Europe and global rails.
            </p>
          </motion.div>

          {/* Supported payment rails */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-[0_1px_3px_rgba(15,23,42,0.04)] px-5 py-5"
          >
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-zinc-400 mb-4">
              Supported Payment Rails (Per-Merchant Configuration)
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {[
                { key: "visa", el: <VisaLogo className="h-3.5" /> },
                { key: "mc", el: <MastercardLogo className="h-4" /> },
                { key: "amex", el: <AmexLogo className="h-4" /> },
                { key: "applepay", el: <ApplePayLogo className="h-5" /> },
                { key: "gpay", el: <GooglePayLogo className="h-5" /> },
                { key: "multibanco", el: <MultibancoLogo className="h-5" /> },
                { key: "mbway", el: <MbWayLogo className="h-4" /> },
                { key: "bizum", el: <BizumLogo className="h-4" /> },
                { key: "pix", el: <PixLogo className="h-4" /> },
                { key: "klarna", el: <KlarnaLogo className="h-4" /> },
              ].map((item) => (
                <div
                  key={item.key}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3"
                >
                  {item.el}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {[
              {
                icon: Zap,
                title: "Smart Routing",
                desc: "Automatic gateway orchestration by currency, country, and active merchant rules.",
              },
              {
                icon: Globe,
                title: "Iberian & Global Rails",
                desc: "Cards, Apple Pay, Google Pay, Multibanco, MB WAY, Bizum, PIX, and Klarna.",
              },
              {
                icon: Layers,
                title: "Hosted & Embedded",
                desc: "Hosted checkout links or drop-in iframe embed with deterministic idempotency.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 text-left space-y-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
              >
                <div className="h-9 w-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/60 flex items-center justify-center">
                  <feature.icon className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Session hint */}
          <div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Open a session via{" "}
              <code className="rounded border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-slate-800 dark:text-zinc-200">
                /pay/:sessionId
              </code>{" "}
              or embed via{" "}
              <code className="rounded border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-slate-800 dark:text-zinc-200">
                /embed/:sessionId
              </code>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <span>Powered by</span>
            <XPayLogo variant="compact" size="xs" animated={false} />
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>PCI-DSS Level 1 via Stripe · 256-bit TLS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
