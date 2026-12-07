"use client";

import { Clock, Lock, Receipt, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import type { CheckoutSession } from "@/types/checkout";
import { formatCurrency } from "@/types/checkout";
import { useI18n } from "@/lib/i18n";
import { CountdownTimer } from "@/components/checkout/CountdownTimer";
import { CardBrandStrip } from "@/components/checkout/PaymentMethodLogos";

interface OrderBlockProps {
  session: CheckoutSession;
  brandColor: string;
  onExpire?: () => void;
}

export function OrderBlock({ session, brandColor, onExpire }: OrderBlockProps) {
  const { t } = useI18n();
  const { amount, currency, reference, storeName, description, expiresAt, metadata } = session;

  const expiration = expiresAt || metadata?.expiresAt;
  const accent = brandColor && brandColor !== "#111111" ? brandColor : "#059669";

  return (
    <motion.div
      className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Restrained 2px institutional top rule */}
      <div className="h-[2px] w-full" style={{ backgroundColor: accent }} />

      {/* Header */}
      <div className="px-5 sm:px-6 pt-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {session.logoUrl ? (
              <div className="h-10 w-10 rounded-lg border border-slate-200/80 dark:border-zinc-800 bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={session.logoUrl}
                  alt={storeName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ) : (
              <div
                className="flex items-center justify-center h-10 w-10 rounded-lg shrink-0 border"
                style={{
                  backgroundColor: `${accent}0D`,
                  borderColor: `${accent}24`,
                }}
              >
                <Receipt className="h-4 w-4" style={{ color: accent }} />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-zinc-400">
                {t("block.order.title")}
              </p>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 truncate mt-0.5">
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
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border shrink-0 tabular-nums transition-colors ${
                      isExpired
                        ? "text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40"
                        : isUrgent
                          ? "text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/40"
                          : "text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/40"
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

      <div className="h-px bg-slate-100 dark:bg-zinc-800 mx-5 sm:mx-6" />

      {/* Amount & Details */}
      <div className="px-5 sm:px-6 py-5 sm:py-6 space-y-4">
        {description && (
          <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        <div className="rounded-lg border border-slate-200/80 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-950/60 px-4 py-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-zinc-400">
            {t("block.order.amount")}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <p className="text-3xl sm:text-[2.125rem] font-semibold text-slate-950 dark:text-zinc-50 tracking-tight leading-none tabular-nums">
              {formatCurrency(amount, currency)}
            </p>
            <span className="rounded border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-0.5 text-[11px] font-mono font-semibold text-slate-600 dark:text-zinc-300 uppercase">
              {currency}
            </span>
          </div>
        </div>

        {reference && (
          <div className="flex items-center justify-between gap-2 text-xs pt-0.5">
            <span className="text-slate-500 dark:text-zinc-400">{t("block.order.reference")}</span>
            <span className="font-mono font-medium text-slate-800 dark:text-zinc-200 bg-slate-100/80 dark:bg-zinc-800/80 px-2.5 py-1 rounded border border-slate-200/70 dark:border-zinc-700 truncate max-w-[200px] tabular-nums">
              {reference}
            </span>
          </div>
        )}
      </div>

      {/* Trust & Accepted Cards Strip */}
      <div className="border-t border-slate-100 dark:border-zinc-800 bg-slate-50/60 dark:bg-zinc-950/40 px-5 sm:px-6 py-4 space-y-3">
        <CardBrandStrip />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-slate-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            {t("trust.tls")}
          </span>
          <span className="text-slate-300 dark:text-zinc-700">•</span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            {t("trust.pci")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
