"use client";

import { Clock, Lock, Receipt, ShieldCheck } from "lucide-react";
import type { CheckoutSession } from "@/types/checkout";
import { formatCurrency } from "@/types/checkout";
import { useI18n } from "@/lib/i18n";
import { CountdownTimer } from "@/components/checkout/CountdownTimer";
import { CardBrandStrip } from "@/components/checkout/PaymentMethodLogos";
import { motion } from "framer-motion";

interface OrderBlockProps {
  session: CheckoutSession;
  brandColor: string;
  onExpire?: () => void;
}

export function OrderBlock({ session, brandColor, onExpire }: OrderBlockProps) {
  const { t } = useI18n();
  const { amount, currency, reference, storeName, description, expiresAt, metadata } = session;

  const expiration = expiresAt || metadata?.expiresAt;

  return (
    <motion.div
      className="rounded-2xl border border-border/70 bg-white dark:bg-zinc-900/90 shadow-[0_12px_36px_-24px_rgba(15,23,42,0.22)] overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Top accent bar */}
      <div
        className="h-1 w-full"
        style={{
          background:
            brandColor && brandColor !== "#111111"
              ? `linear-gradient(90deg, ${brandColor}, #10b981)`
              : "linear-gradient(90deg, #84cc16, #10b981)",
        }}
      />

      {/* Header */}
      <div className="px-5 sm:px-6 pt-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {session.logoUrl ? (
              <div className="h-10 w-10 rounded-xl border border-border/60 bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={session.logoUrl}
                  alt={storeName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ) : (
              <div
                className="flex items-center justify-center h-10 w-10 rounded-xl shrink-0 border"
                style={{
                  backgroundColor: `${brandColor}10`,
                  borderColor: `${brandColor}22`,
                }}
              >
                <Receipt className="h-4 w-4" style={{ color: brandColor }} />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {t("block.order.title")}
              </p>
              <h2 className="text-sm font-semibold text-foreground truncate mt-0.5">
                {storeName}
              </h2>
            </div>
          </div>

          {expiration && (
            <CountdownTimer targetDate={expiration} onExpire={onExpire}>
              {({ formatted, isExpired, total }) => {
                const isUrgent = !isExpired && total <= 300;
                return (
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border shrink-0 tabular-nums transition-colors ${
                      isExpired
                        ? "text-destructive border-destructive/30 bg-destructive/5"
                        : isUrgent
                          ? "text-amber-700 dark:text-amber-300 border-amber-500/30 bg-amber-500/10"
                          : "text-emerald-700 dark:text-emerald-300 border-emerald-500/25 bg-emerald-500/[0.07]"
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    {isExpired ? t("session.expired") : formatted}
                  </span>
                );
              }}
            </CountdownTimer>
          )}
        </div>
      </div>

      <div className="h-px bg-border/50 mx-5 sm:mx-6" />

      {/* Amount & Details */}
      <div className="px-5 sm:px-6 py-5 sm:py-6 space-y-4">
        {description && (
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        <div className="rounded-xl border border-border/60 bg-slate-50/80 dark:bg-zinc-950/60 px-4 py-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            {t("block.order.amount")}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <p className="text-3xl sm:text-[2.25rem] font-bold text-foreground tracking-tight leading-none tabular-nums">
              {formatCurrency(amount, currency)}
            </p>
            <span className="rounded-md border border-border/70 bg-white dark:bg-zinc-900 px-2 py-0.5 text-[11px] font-mono font-semibold text-muted-foreground uppercase">
              {currency}
            </span>
          </div>
        </div>

        {reference && (
          <div className="flex items-center justify-between gap-2 text-xs pt-0.5">
            <span className="text-muted-foreground">{t("block.order.reference")}</span>
            <span className="font-mono font-medium text-foreground/85 bg-muted/60 px-2.5 py-1 rounded-md border border-border/50 truncate max-w-[200px]">
              {reference}
            </span>
          </div>
        )}
      </div>

      {/* Trust & Accepted Cards Strip */}
      <div className="border-t border-border/50 bg-slate-50/70 dark:bg-zinc-950/40 px-5 sm:px-6 py-4 space-y-3">
        <CardBrandStrip />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-emerald-600 dark:text-lime-400" />
            {t("trust.tls")}
          </span>
          <span className="text-border">•</span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3 w-3 text-emerald-600 dark:text-lime-400" />
            {t("trust.pci")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
