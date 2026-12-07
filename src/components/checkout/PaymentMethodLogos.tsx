"use client";

import { cn } from "@/lib/utils";
import { CreditCard, Globe, Layers3 } from "lucide-react";

interface LogoProps {
  className?: string;
}

/* ============================================================================
 * CARD BRAND LOGOS
 * ========================================================================== */

/** Official-style Visa vector logo (#1A1F71) */
export function VisaLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-4 w-auto", className)}
      role="img"
      aria-label="Visa"
    >
      <path
        d="M26.5 18.8H22.2L24.9 3.2H29.2L26.5 18.8ZM18.4 3.2L14.3 13.9L13.8 11.4L12.3 4.5C12.1 3.6 11.4 3.2 10.5 3.2H4.2L4.1 3.6C5.6 4 7 4.6 8.2 5.3L11.8 18.8H16.3L23.1 3.2H18.4ZM52.4 18.8H56.4L53 3.2H49.4C48.5 3.2 47.8 3.7 47.4 4.5L41.4 18.8H45.9L46.8 16.3H52L52.4 18.8ZM48 12.9L50.2 6.8L51.5 12.9H48ZM40.9 7.2L41.5 3.7C40.2 3.2 38.6 2.9 37 2.9C32.7 2.9 29.8 5.1 29.8 8.3C29.8 10.7 31.9 12 33.5 12.8C35.1 13.6 35.7 14.1 35.7 14.8C35.7 15.9 34.4 16.4 33.1 16.4C31.3 16.4 30.3 16.1 28.8 15.4L28.2 15.1L27.6 18.7C28.8 19.2 30.9 19.7 33.1 19.7C37.7 19.7 40.6 17.5 40.6 14.1C40.6 12.2 39.4 10.7 36.8 9.5C35.3 8.7 34.4 8.2 34.4 7.5C34.4 6.8 35.2 6.1 36.9 6.1C38.3 6.1 39.4 6.4 40.2 6.7L40.6 6.9L40.9 7.2Z"
        fill="#1A1F71"
      />
      <path d="M13.8 11.4L12.3 4.5C12.1 3.6 11.4 3.2 10.5 3.2H4.2L4.1 3.6C7 4.4 9.6 6.2 11 8.5L13.8 11.4Z" fill="#F9A533" />
    </svg>
  );
}

/** Official-style Mastercard overlapping circles logo */
export function MastercardLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 42 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="Mastercard"
    >
      <circle cx="15" cy="13" r="10" fill="#EB001B" />
      <circle cx="27" cy="13" r="10" fill="#F79E1B" />
      <path
        d="M21 5.14C23.43 6.96 25 9.8 25 13C25 16.2 23.43 19.04 21 20.86C18.57 19.04 17 16.2 17 13C17 9.8 18.57 6.96 21 5.14Z"
        fill="#FF5F00"
      />
    </svg>
  );
}

/** Official-style American Express blue badge logo (#006FCF) */
export function AmexLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="American Express"
    >
      <rect width="48" height="26" rx="4" fill="#006FCF" />
      <text
        x="24"
        y="16.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="10.5"
        letterSpacing="0.06em"
      >
        AMEX
      </text>
    </svg>
  );
}

/** Official-style Elo Brazilian card brand logo */
export function EloLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 54 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-4 w-auto", className)}
      role="img"
      aria-label="Elo"
    >
      {/* Elo tricolor arcs */}
      <path d="M12.5 4.2A7.8 7.8 0 0 1 19.6 8.8" stroke="#FFCB05" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M5.4 8.8A7.8 7.8 0 0 1 12.5 4.2" stroke="#00A4E0" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M19.6 15.2A7.8 7.8 0 0 1 5.4 15.2" stroke="#EF4123" strokeWidth="2.8" strokeLinecap="round" />
      <text
        x="25"
        y="16.5"
        fill="currentColor"
        className="text-zinc-900 dark:text-zinc-100"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="13.5"
        letterSpacing="-0.02em"
      >
        elo
      </text>
    </svg>
  );
}

/** Official-style Discover card brand logo */
export function DiscoverLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 68 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-4 w-auto", className)}
      role="img"
      aria-label="Discover"
    >
      <text
        x="2"
        y="15"
        fill="#1E293B"
        className="dark:fill-zinc-100"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="10.5"
        letterSpacing="0.04em"
      >
        DISC
      </text>
      <circle cx="35.5" cy="11.2" r="4.2" fill="#F76F1E" />
      <text
        x="41"
        y="15"
        fill="#1E293B"
        className="dark:fill-zinc-100"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="10.5"
        letterSpacing="0.04em"
      >
        VER
      </text>
      <path d="M36 19.5C47 19.5 57.5 18 65 15.2V19.5H36Z" fill="#F76F1E" />
    </svg>
  );
}

/* ============================================================================
 * DIGITAL WALLET LOGOS
 * ========================================================================== */

/** Official-style Apple Pay vector logo */
export function ApplePayLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="Apple Pay"
    >
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="24.5"
        rx="5"
        className="fill-zinc-950 dark:fill-zinc-900 stroke-zinc-800 dark:stroke-zinc-700"
        strokeWidth="1.2"
      />
      {/* Apple icon */}
      <path
        d="M19.8 10.6C20.4 9.9 20.8 8.9 20.7 8C19.8 8 18.7 8.6 18.1 9.3C17.5 9.9 17.1 10.9 17.2 11.8C18.2 11.9 19.2 11.3 19.8 10.6ZM20.7 12C19.3 11.9 18.1 12.8 17.4 12.8C16.7 12.8 15.7 12 14.6 12C13.1 12 11.8 12.9 11.1 14.2C9.6 16.8 10.7 20.6 12.1 22.7C12.8 23.7 13.7 24.8 14.8 24.8C15.8 24.7 16.3 24.1 17.5 24.1C18.7 24.1 19.1 24.8 20.2 24.8C21.3 24.8 22.1 23.8 22.8 22.7C23.6 21.5 23.9 20.4 23.9 20.3C23.9 20.3 21.7 19.4 21.7 16.9C21.7 14.8 23.4 13.8 23.5 13.7C22.5 12.2 21 12 20.7 12Z"
        fill="#FFFFFF"
        transform="translate(2, -3.4) scale(0.86)"
      />
      <text
        x="26"
        y="17.2"
        fill="#FFFFFF"
        fontFamily="-apple-system, BlinkMacSystemFont, system-ui, sans-serif"
        fontWeight="600"
        fontSize="12.2"
        letterSpacing="-0.02em"
      >
        Pay
      </text>
    </svg>
  );
}

/** Official-style Google Pay vector logo */
export function GooglePayLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 68 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="Google Pay"
    >
      <rect
        x="0.75"
        y="0.75"
        width="66.5"
        height="24.5"
        rx="5"
        className="fill-white dark:fill-zinc-900 stroke-zinc-200 dark:stroke-zinc-700"
        strokeWidth="1.2"
      />
      {/* 4-color Google G */}
      <g transform="translate(9, 6.2) scale(0.56)">
        <path
          d="M23.5 12.3C23.5 11.4 23.4 10.6 23.3 9.8H12V14.4H18.5C18.2 15.9 17.3 17.2 16 18.1V21.1H19.9C22.2 19 23.5 15.9 23.5 12.3Z"
          fill="#4285F4"
        />
        <path
          d="M12 24C15.2 24 18 22.9 19.9 21.1L16 18.1C14.9 18.8 13.6 19.2 12 19.2C8.9 19.2 6.3 17.1 5.3 14.3H1.3V17.4C3.3 21.3 7.3 24 12 24Z"
          fill="#34A853"
        />
        <path
          d="M5.3 14.3C5.1 13.6 4.9 12.8 4.9 12C4.9 11.2 5.1 10.4 5.3 9.7V6.6H1.3C0.5 8.2 0 10.1 0 12C0 13.9 0.5 15.8 1.3 17.4L5.3 14.3Z"
          fill="#FBBC05"
        />
        <path
          d="M12 4.8C13.8 4.8 15.3 5.4 16.6 6.6L20 3.2C17.9 1.2 15.2 0 12 0C7.3 0 3.3 2.7 1.3 6.6L5.3 9.7C6.3 6.9 8.9 4.8 12 4.8Z"
          fill="#EA4335"
        />
      </g>
      <text
        x="27.5"
        y="17.1"
        className="fill-zinc-700 dark:fill-zinc-200"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="600"
        fontSize="12"
        letterSpacing="-0.01em"
      >
        Pay
      </text>
    </svg>
  );
}

/* ============================================================================
 * LOCAL & INSTANT PAYMENT LOGOS
 * ========================================================================== */

/** Official-style PIX diamond emblem + wordmark in #32BCAD */
export function PixLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 74 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="PIX"
    >
      {/* Official 4-petal PIX diamond emblem */}
      <g transform="translate(2, 2)">
        <path
          d="M11 1.6L14.9 5.5C15.5 6.1 15.5 7 14.9 7.6L11.9 10.6C11.4 11.1 10.6 11.1 10.1 10.6L7.1 7.6C6.5 7 6.5 6.1 7.1 5.5L11 1.6Z"
          fill="#32BCAD"
        />
        <path
          d="M11 20.4L7.1 16.5C6.5 15.9 6.5 15 7.1 14.4L10.1 11.4C10.6 10.9 11.4 10.9 11.9 11.4L14.9 14.4C15.5 15 15.5 15.9 14.9 16.5L11 20.4Z"
          fill="#32BCAD"
        />
        <path
          d="M1.6 11L5.5 7.1C6.1 6.5 7 6.5 7.6 7.1L10.6 10.1C11.1 10.6 11.1 11.4 10.6 11.9L7.6 14.9C7 15.5 6.1 15.5 5.5 14.9L1.6 11Z"
          fill="#32BCAD"
        />
        <path
          d="M20.4 11L16.5 14.9C15.9 15.5 15 15.5 14.4 14.9L11.4 11.9C10.9 11.4 10.9 10.6 11.4 10.1L14.4 7.1C15 6.5 15.9 6.5 16.5 7.1L20.4 11Z"
          fill="#32BCAD"
        />
      </g>
      {/* PIX wordmark */}
      <text
        x="29"
        y="18.2"
        fill="#32BCAD"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.04em"
      >
        pix
      </text>
    </svg>
  );
}

/** Official-style MB WAY logo (Portugal) */
export function MbWayLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 78 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="MB WAY"
    >
      <rect x="0.5" y="1" width="28" height="24" rx="5" fill="#E30613" />
      <text
        x="14.5"
        y="17.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="11.5"
        letterSpacing="-0.02em"
      >
        MB
      </text>
      <text
        x="33.5"
        y="17.5"
        className="fill-zinc-900 dark:fill-zinc-100"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="13.2"
        letterSpacing="0.03em"
      >
        WAY
      </text>
    </svg>
  );
}

/** Official-style Multibanco logo (Portugal) */
export function MultibancoLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-auto", className)}
      role="img"
      aria-label="Multibanco"
    >
      <rect x="1" y="1" width="34" height="30" rx="6" fill="#004B8D" />
      <path
        d="M6.5 23V9H10.5L13.5 16.8L16.5 9H20.5V23H17.4V14.2L14.6 21.2H12.4L9.6 14.2V23H6.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M22.2 23V9H27.3C29.6 9 31 10.2 31 12.2C31 13.6 30.2 14.6 28.9 15.1C30.4 15.5 31.4 16.7 31.4 18.4C31.4 21.1 29.7 23 26.8 23H22.2ZM25.2 14.2H26.7C27.6 14.2 28.1 13.7 28.1 12.9C28.1 12.1 27.6 11.6 26.7 11.6H25.2V14.2ZM25.2 20.3H26.9C27.9 20.3 28.4 19.7 28.4 18.7C28.4 17.7 27.9 17.1 26.9 17.1H25.2V20.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official-style SEPA logo (Europe) */
export function SepaLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 68 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="SEPA"
    >
      <rect x="0.5" y="1" width="67" height="24" rx="5" fill="#003399" />
      <circle cx="11" cy="13" r="5" stroke="#FFCC00" strokeWidth="1.3" strokeDasharray="1.6 2.1" />
      <text
        x="21.5"
        y="17.2"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="12.5"
        letterSpacing="0.08em"
      >
        SEPA
      </text>
    </svg>
  );
}

/** Official-style Klarna pink badge logo */
export function KlarnaLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 68 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="Klarna"
    >
      <rect x="0.5" y="1" width="67" height="24" rx="6" fill="#FFB3C7" />
      <text
        x="34"
        y="17.2"
        textAnchor="middle"
        fill="#0A0B09"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="13"
        letterSpacing="-0.02em"
      >
        Klarna.
      </text>
    </svg>
  );
}

/** Official-style Bizum logo (Spain) */
export function BizumLogo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 72 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-auto", className)}
      role="img"
      aria-label="Bizum"
    >
      <path d="M5 13L11.5 6.5L14.2 9.2L10.4 13L14.2 16.8L11.5 19.5L5 13Z" fill="#05C3DD" />
      <path d="M18 13L11.5 6.5L8.8 9.2L12.6 13L8.8 16.8L11.5 19.5L18 13Z" fill="#00A9A5" opacity="0.85" />
      <text
        x="22"
        y="17.4"
        fill="#00A9A5"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="14"
        letterSpacing="-0.02em"
      >
        bizum
      </text>
    </svg>
  );
}

/* ============================================================================
 * COMPOSITE STRIPS & RESOLVER
 * ========================================================================== */

/** Compact card brand badge strip (Visa, Mastercard, Amex, Elo, Discover) */
export function CardBrandStrip({
  className,
  includeLocal = false,
}: {
  className?: string;
  includeLocal?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <span className="inline-flex h-6 items-center justify-center rounded-md border border-border/60 bg-white px-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <VisaLogo className="h-3" />
      </span>
      <span className="inline-flex h-6 items-center justify-center rounded-md border border-border/60 bg-white px-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <MastercardLogo className="h-3.5" />
      </span>
      <span className="inline-flex h-6 items-center justify-center rounded-md border border-border/60 bg-white px-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <AmexLogo className="h-4" />
      </span>
      {includeLocal && (
        <>
          <span className="inline-flex h-6 items-center justify-center rounded-md border border-border/60 bg-white px-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <EloLogo className="h-3.5" />
          </span>
          <span className="inline-flex h-6 items-center justify-center rounded-md border border-border/60 bg-white px-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <DiscoverLogo className="h-3" />
          </span>
        </>
      )}
    </div>
  );
}

/** Compact wallet badge strip (Apple Pay, Google Pay) */
export function WalletBrandStrip({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <ApplePayLogo className="h-5" />
      <GooglePayLogo className="h-5" />
    </div>
  );
}

/** Smart SVG resolver for any checkout payment method code */
export function PaymentMethodLogo({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  const normalized = code.toLowerCase().replace(/-/g, "_");

  switch (normalized) {
    case "card":
      return (
        <div className={cn("flex items-center gap-1.5", className)}>
          <VisaLogo className="h-3.5" />
          <MastercardLogo className="h-4" />
        </div>
      );
    case "stripe_all":
      return (
        <div className={cn("flex items-center gap-1", className)}>
          <ApplePayLogo className="h-4" />
          <GooglePayLogo className="h-4" />
        </div>
      );
    case "apple_pay":
      return <ApplePayLogo className={cn("h-5", className)} />;
    case "google_pay":
      return <GooglePayLogo className={cn("h-5", className)} />;
    case "pix":
      return <PixLogo className={cn("h-5", className)} />;
    case "mbway":
    case "mb_way":
      return <MbWayLogo className={cn("h-5", className)} />;
    case "multibanco":
      return <MultibancoLogo className={cn("h-6", className)} />;
    case "bizum":
      return <BizumLogo className={cn("h-5", className)} />;
    case "sepa":
    case "sepa_debit":
      return <SepaLogo className={cn("h-5", className)} />;
    case "klarna":
      return <KlarnaLogo className={cn("h-5", className)} />;
    case "elo":
      return <EloLogo className={cn("h-4", className)} />;
    case "amex":
      return <AmexLogo className={cn("h-4", className)} />;
    case "discover":
      return <DiscoverLogo className={cn("h-4", className)} />;
    case "usdt":
    case "crypto":
      return <Globe className={cn("h-5 w-5 text-emerald-600", className)} />;
    default:
      return <CreditCard className={cn("h-5 w-5 text-zinc-700 dark:text-zinc-300", className)} />;
  }
}

export { Layers3 };
