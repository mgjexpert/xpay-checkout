"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, MapPin, ShieldCheck, WalletCards } from "lucide-react";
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
    PT: ["mb_way", "mbway", "multibanco", "card", "stripe_all", "apple_pay", "google_pay", "klarna", "bizum"],
    ES: ["bizum", "card", "stripe_all", "apple_pay", "google_pay", "klarna", "mb_way", "multibanco"],
    BR: ["pix", "card", "stripe_all", "apple_pay", "google_pay", "mb_way", "multibanco"],
  };
  const order = orders[country] || [
    "card",
    "apple_pay",
    "google_pay",
    "multibanco",
    "mb_way",
    "mbway",
    "bizum",
    "pix",
    "klarna",
    "stripe_all",
  ];
  const index = order.indexOf(method);
  return index === -1 ? 100 : index;
}

function subtitleFor(code: string, t: (key: string) => string) {
  switch (normalize(code)) {
    case "card":
      return t("block.payment.cardBrands") || "Visa, Mastercard & American Express";
    case "stripe_all":
      return "Apple Pay, Google Pay, Link & local wallets";
    case "apple_pay":
      return "Biometric checkout on Apple devices";
    case "google_pay":
      return "Instant checkout with Google Wallet";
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
      return "Pague agora ou em prestações";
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
    case "mb_way":
    case "mbway":
      return "Instant";
    case "card":
      return "3DS · PCI";
    case "multibanco":
      return "SIBS";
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

  const accentColor = brandColor && brandColor !== "#111111" ? brandColor : "#059669";

  return (
    <motion.section
      className="relative overflow-hidden rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 px-5 pb-4 pt-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border"
            style={{
              backgroundColor: `${accentColor}0D`,
              borderColor: `${accentColor}26`,
              color: accentColor,
            }}
          >
            <WalletCards className="h-4 w-4" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-zinc-100 leading-none">
              {t("block.payment.title")}
            </h2>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">
              {t("block.order.secureBadge")}
            </p>
          </div>
        </div>

        {effectiveCountry && (
          <div className="inline-flex items-center gap-1 rounded-md border border-slate-200/80 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 px-2 py-1 text-[10px] font-mono font-semibold text-slate-600 dark:text-zinc-400">
            <MapPin className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            {effectiveCountry.toUpperCase()}
          </div>
        )}
      </div>

      <div className="mx-5 h-px bg-slate-100 dark:bg-zinc-800 sm:mx-6" />

      {/* Methods Grid */}
      <div className="p-4 sm:p-5">
        {!enabled && ordered.length > 0 && (
          <div className="mb-3.5 rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-2.5 text-center text-xs font-medium text-amber-900 dark:text-amber-300">
            {t("block.payment.disabledHint")}
          </div>
        )}

        {ordered.length === 0 ? (
          <div className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/50 px-5 py-8 text-center space-y-2">
            <AlertCircle className="h-5 w-5 text-slate-400 mx-auto" />
            <p className="text-sm font-medium text-slate-800 dark:text-zinc-200">
              Nenhum método de pagamento disponível
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-xs mx-auto">
              Esta sessão não tem métodos de pagamento ativos configurados para esta loja.
            </p>
          </div>
        ) : (
          <div className={`grid grid-cols-1 gap-2.5 ${ordered.length > 1 ? "sm:grid-cols-2" : ""}`}>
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
        )}

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-zinc-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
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
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.14 }}
      className={`group relative flex flex-col justify-between min-h-[104px] overflow-hidden rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        disabled
          ? "cursor-not-allowed border-slate-200/70 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950/40 opacity-55"
          : selected
            ? "border-emerald-600 dark:border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/25 ring-1 ring-emerald-600/20"
            : "border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950/50 hover:border-slate-300 dark:hover:border-zinc-700 hover:bg-slate-50/70 dark:hover:bg-zinc-900"
      }`}
      aria-pressed={selected}
      aria-label={label}
    >
      {/* Top row: Official SVG Logo + Radio/Check indicator */}
      <div className="flex items-center justify-between gap-2 w-full">
        <div className="flex h-9 items-center rounded-md border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5">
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
            <span className="rounded border border-slate-200/80 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {badge}
            </span>
          )}
          <div
            className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
              selected
                ? "border-transparent text-white"
                : "border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
            }`}
            style={selected ? { backgroundColor: accentColor } : undefined}
          >
            <AnimatePresence>
              {selected && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 28 }}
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
        <p className="text-[13px] font-semibold tracking-tight text-slate-900 dark:text-zinc-100 leading-snug">
          {label}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">
          {subtitle}
        </p>
      </div>
    </motion.button>
  );
}
