"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, MapPin, ShieldCheck, WalletCards } from "lucide-react";
import type { ApiPaymentMethod } from "@/types/checkout";
import { useI18n } from "@/lib/i18n";
import { useCountry } from "@/hooks/use-country";
import {
  AmexLogo,
  ApplePayLogo,
  GooglePayLogo,
  MastercardLogo,
  PaymentMethodLogo,
  VisaLogo,
} from "@/components/checkout/PaymentMethodLogos";

interface PaymentWallProps {
  paymentMethods: ApiPaymentMethod[];
  enabled: boolean;
  selectedMethodCode: string | null;
  locked: boolean;
  onSelectMethod: (method: ApiPaymentMethod) => void;
  brandColor: string;
  countryCode?: string;
}

const normalize = (code: string) => code.toLowerCase().replace(/-/g, "_");

function priority(code: string, countryCode?: string) {
  const country = String(countryCode || "").toUpperCase();
  const method = normalize(code);
  const orders: Record<string, string[]> = {
    PT: ["mb_way", "mbway", "multibanco", "card", "stripe_all", "apple_pay", "google_pay", "sepa", "klarna", "bizum"],
    ES: ["bizum", "card", "stripe_all", "apple_pay", "google_pay", "sepa", "klarna", "mb_way", "multibanco"],
    BR: ["pix", "card", "stripe_all", "apple_pay", "google_pay", "mb_way", "multibanco"],
  };
  const order = orders[country] || [
    "card",
    "apple_pay",
    "google_pay",
    "pix",
    "mb_way",
    "mbway",
    "multibanco",
    "sepa",
    "klarna",
    "stripe_all",
    "bizum",
  ];
  const index = order.indexOf(method);
  return index === -1 ? 100 : index;
}

function subtitleFor(code: string, t: (key: string) => string) {
  switch (normalize(code)) {
    case "card":
      return t("block.payment.cardBrands") || "Visa, Mastercard, Amex & Elo";
    case "stripe_all":
      return "Apple Pay, Google Pay, Link & local wallets";
    case "apple_pay":
      return "Fast biometric checkout on Apple devices";
    case "google_pay":
      return "Instant checkout with your Google wallet";
    case "pix":
      return "Instant QR Code & Copy-Paste confirmation";
    case "mb_way":
    case "mbway":
      return "Confirme diretamente na aplicação MB WAY";
    case "bizum":
      return "Autorize na aplicação do seu banco";
    case "multibanco":
      return "Entidade e Referência bancária imediata";
    case "sepa":
    case "sepa_debit":
      return "Débito direto bancário na zona Euro";
    case "klarna":
      return "Pague agora ou em prestações sem fricção";
    default:
      return t("footer.secure") || "Pagamento seguro";
  }
}

function labelFor(method: ApiPaymentMethod, t: (key: string) => string) {
  switch (normalize(method.code)) {
    case "card":
      return t("method.card") || "Cartão";
    case "stripe_all":
      return "Wallets & Express";
    case "apple_pay":
      return t("method.applePay") || "Apple Pay";
    case "google_pay":
      return t("method.googlePay") || "Google Pay";
    case "pix":
      return t("method.pix") || "PIX";
    case "mb_way":
    case "mbway":
      return t("method.mbway") || "MB WAY";
    case "bizum":
      return t("method.bizum") || "Bizum";
    case "multibanco":
      return t("method.multibanco") || "Multibanco";
    case "sepa":
    case "sepa_debit":
      return t("method.sepa") || "SEPA";
    case "klarna":
      return t("method.klarna") || "Klarna";
    default:
      return method.label || method.code;
  }
}

function badgeFor(code: string): string | null {
  switch (normalize(code)) {
    case "pix":
      return "Instant";
    case "mb_way":
    case "mbway":
      return "Instant";
    case "card":
      return "3DS · PCI";
    case "stripe_all":
      return "Express";
    default:
      return null;
  }
}

export function PaymentWall({
  paymentMethods,
  enabled,
  selectedMethodCode,
  locked,
  onSelectMethod,
  brandColor,
  countryCode,
}: PaymentWallProps) {
  const { t } = useI18n();
  const detectedCountry = useCountry();
  const effectiveCountry = countryCode || detectedCountry;
  const ordered = [...paymentMethods].sort(
    (a, b) => priority(a.code, effectiveCountry) - priority(b.code, effectiveCountry)
  );

  const accentColor = brandColor && brandColor !== "#111111" ? brandColor : "#10b981";

  return (
    <motion.section
      className="relative overflow-hidden rounded-2xl border border-border/70 bg-white dark:bg-zinc-900/90 shadow-[0_12px_36px_-24px_rgba(15,23,42,0.22)]"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 px-5 pb-4 pt-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border"
            style={{
              backgroundColor: `${accentColor}12`,
              borderColor: `${accentColor}28`,
              color: accentColor,
            }}
          >
            <WalletCards className="h-4 w-4" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-foreground leading-none">
              {t("block.payment.title")}
            </h2>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {t("block.order.secureBadge")}
            </p>
          </div>
        </div>

        {effectiveCountry && (
          <div className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-slate-50 dark:bg-zinc-950/60 px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">
            <MapPin className="h-3 w-3 text-emerald-600 dark:text-lime-400" />
            {effectiveCountry.toUpperCase()}
          </div>
        )}
      </div>

      <div className="mx-5 h-px bg-border/50 sm:mx-6" />

      {/* Methods Grid */}
      <div className="p-4 sm:p-5">
        {!enabled && (
          <div className="mb-3.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-2.5 text-center text-xs font-medium text-amber-800 dark:text-amber-300">
            {t("block.payment.disabledHint")}
          </div>
        )}

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ordered.map((method) => (
            <MethodCard
              key={method.code}
              method={method}
              selected={normalize(selectedMethodCode || "") === normalize(method.code)}
              disabled={!enabled || locked}
              accentColor={accentColor}
              label={labelFor(method, t)}
              subtitle={subtitleFor(method.code, t)}
              onClick={() => onSelectMethod(method)}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground/75">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-lime-400" />
          <span>{t("trust.pci")}</span>
        </div>
      </div>
    </motion.section>
  );
}

function MethodCard({
  method,
  selected,
  disabled,
  accentColor,
  label,
  subtitle,
  onClick,
}: {
  method: ApiPaymentMethod;
  selected: boolean;
  disabled: boolean;
  accentColor: string;
  label: string;
  subtitle: string;
  onClick: () => void;
}) {
  const code = normalize(method.code);
  const isCard = code === "card";
  const isMore = code === "stripe_all";
  const badge = badgeFor(code);

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.99 }}
      className={`group relative flex flex-col justify-between min-h-[108px] overflow-hidden rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        disabled
          ? "cursor-not-allowed border-border/50 bg-muted/25 opacity-50"
          : selected
            ? "border-emerald-500/70 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.08] shadow-[0_8px_24px_-14px_rgba(16,185,129,0.45)]"
            : "border-border/70 bg-slate-50/50 dark:bg-zinc-950/50 hover:border-emerald-500/40 hover:bg-white dark:hover:bg-zinc-900 hover:shadow-[0_10px_24px_-16px_rgba(15,23,42,0.22)]"
      }`}
      aria-pressed={selected}
      aria-label={label}
    >
      {/* Top row: Official SVG Logo + Radio/Check indicator */}
      <div className="flex items-center justify-between gap-2 w-full">
        <div className="flex h-9 items-center rounded-lg border border-border/60 bg-white dark:bg-zinc-900 px-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          {isCard ? (
            <div className="flex items-center gap-1.5">
              <VisaLogo className="h-3" />
              <MastercardLogo className="h-3.5" />
              <AmexLogo className="h-3.5" />
            </div>
          ) : isMore ? (
            <div className="flex items-center gap-1">
              <ApplePayLogo className="h-4" />
              <GooglePayLogo className="h-4" />
            </div>
          ) : (
            <PaymentMethodLogo code={code} />
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {badge && !selected && (
            <span className="rounded-full border border-border/60 bg-white dark:bg-zinc-900 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
              {badge}
            </span>
          )}
          <div
            className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
              selected
                ? "border-transparent text-white shadow-sm"
                : "border-border/80 bg-white dark:bg-zinc-900"
            }`}
            style={selected ? { backgroundColor: accentColor } : undefined}
          >
            <AnimatePresence>
              {selected && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 450, damping: 25 }}
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom row: Method title & subtitle */}
      <div className="mt-3">
        <p className="text-[13px] font-semibold tracking-tight text-foreground leading-snug">
          {label}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      </div>
    </motion.button>
  );
}
