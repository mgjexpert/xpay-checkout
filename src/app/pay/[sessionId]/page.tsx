"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useParams, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, RotateCcw, ShieldCheck, X } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { XPayLogo } from "@/components/brand/XPayLogo";
import { OrderBlock } from "@/components/checkout/OrderBlock";
import { CustomerBlock } from "@/components/checkout/CustomerBlock";
import { PaymentWall } from "@/components/checkout/PaymentWall";
import { CardPayment } from "@/components/checkout/methods/CardPayment";
import { PhonePayment } from "@/components/checkout/methods/PhonePayment";
import { AsyncPayment } from "@/components/checkout/methods/AsyncPayment";
import { StatusScreen } from "@/components/checkout/StatusScreen";
import { LanguageSelector } from "@/components/checkout/LanguageSelector";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { getSession, initiatePayment } from "@/lib/api-client";
import { usePolling } from "@/hooks/use-polling";
import type {
  ApiPaymentMethod,
  CheckoutData,
  CheckoutSession,
  CheckoutStep,
  NormalisedInitiateResult,
} from "@/types/checkout";
import {
  formatCurrency,
  isInstantMethodCode,
  isMultibancoCheckoutData,
  isPhoneMethodCode,
  isPixCheckoutData,
  isStripeCheckoutData,
} from "@/types/checkout";

function safeTargetOrigin(value: string | null): string {
  if (!value) return "*";
  try {
    return new URL(value).origin;
  } catch {
    return "*";
  }
}

function postParent(
  status: "SUCCESS" | "CLOSED" | "CANCELLED",
  targetOrigin: string
) {
  if (typeof window !== "undefined" && window.parent !== window) {
    window.parent.postMessage({ type: "XPAY_STATUS", status }, targetOrigin);
    window.parent.postMessage({ type: "XPAYMENTS_STATUS", status }, targetOrigin);
  }
}

function CheckoutSkeleton() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/80 dark:bg-zinc-950">
      <div className="h-[2px] w-full bg-gradient-to-r from-lime-400 via-emerald-500 to-teal-500" />
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 dark:bg-zinc-950/85 border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-border/60 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-6 w-48" />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-border/60 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <Skeleton className="h-5 w-40" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Skeleton className="h-11 w-full rounded-xl" />
                <Skeleton className="h-11 w-full rounded-xl" />
              </div>
            </div>
            <div className="rounded-2xl border border-border/60 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <Skeleton className="h-5 w-40" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Skeleton className="h-28 w-full rounded-xl" />
                <Skeleton className="h-28 w-full rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function CheckoutPageInner() {
  const { t } = useI18n();
  const { setTheme } = useTheme();
  const params = useParams<{ sessionId: string }>();
  const searchParams = useSearchParams();

  const embedded = searchParams.get("embedded") === "1";
  const returnedFromProvider =
    searchParams.get("return") === "1" ||
    searchParams.get("status") === "success";
  const parentOrigin = useMemo(
    () => safeTargetOrigin(searchParams.get("parent_origin")),
    [searchParams]
  );

  const [step, setStep] = useState<CheckoutStep>("loading");
  const [session, setSession] = useState<CheckoutSession | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [customerValid, setCustomerValid] = useState(false);
  const [customerData, setCustomerData] = useState<{
    name: string;
    email: string;
    document?: string;
  }>({ name: "", email: "" });
  const [selectedMethod, setSelectedMethod] = useState<ApiPaymentMethod | null>(null);
  const [initiating, setInitiating] = useState(false);
  const [initiateError, setInitiateError] = useState<string | null>(null);
  const [initiateResult, setInitiateResult] = useState<NormalisedInitiateResult | null>(null);
  const [phoneSubmitted, setPhoneSubmitted] = useState(false);
  const successNotified = useRef(false);

  useEffect(() => {
    const forcedTheme = searchParams.get("theme");
    const merchantTheme = String(session?.metadata?.theme ?? "").toLowerCase();
    setTheme(forcedTheme === "dark" || merchantTheme === "dark" ? "dark" : "light");
  }, [searchParams, session?.metadata?.theme, setTheme]);

  useEffect(() => {
    async function load() {
      const sessionId = params?.sessionId;
      if (!sessionId) return;

      try {
        const data = await getSession(sessionId);
        setSession(data);
        const status = String(data.metadata?.checkoutStatus ?? "pending").toLowerCase();

        if (["paid", "completed", "succeeded"].includes(status)) {
          setStep("success");
        } else if (status === "expired") {
          setStep("expired");
        } else if (["failed", "cancelled", "canceled"].includes(status)) {
          setInitiateError("O pagamento anterior não foi concluído. Pode tentar novamente.");
          setStep("checkout");
        } else if (returnedFromProvider) {
          setStep("processing");
        } else {
          setStep("checkout");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : t("error.loadFailed"));
        setStep("error");
      }
    }

    void load();
  }, [params?.sessionId, returnedFromProvider, t]);

  const handlePollingSuccess = useCallback(() => {
    setStep("success");
    if (!successNotified.current) {
      successNotified.current = true;
      postParent("SUCCESS", parentOrigin);
    }
  }, [parentOrigin]);

  const handlePollingExpired = useCallback(() => {
    setStep("expired");
  }, []);

  const selectedCode = selectedMethod?.code?.toLowerCase().replace(/-/g, "_") || "";
  const pollingEnabled =
    step === "awaiting" ||
    step === "processing" ||
    ((selectedCode === "multibanco" || selectedCode === "pix") && Boolean(initiateResult));

  usePolling({
    sessionId: params?.sessionId || "",
    enabled: pollingEnabled,
    interval: 3000,
    maxAttempts: 200,
    onSuccess: handlePollingSuccess,
    onExpired: handlePollingExpired,
    onError: (message) => {
      if (!message.startsWith("Status:")) return;
      setInitiateError("Pagamento não concluído. Confirme os dados e tente novamente.");
      setSelectedMethod(null);
      setInitiateResult(null);
      setPhoneSubmitted(false);
      setStep("checkout");
    },
  });

  const handleCustomerValidityChange = useCallback(
    (isValid: boolean, data: { name: string; email: string; document?: string }) => {
      setCustomerValid(isValid);
      setCustomerData(data);
    },
    []
  );

  const checkoutReturnUrl = useMemo(() => {
    if (typeof window === "undefined" || !params?.sessionId) return undefined;
    const url = new URL(`/pay/${params.sessionId}`, window.location.origin);
    url.searchParams.set("return", "1");
    if (embedded) url.searchParams.set("embedded", "1");
    const requestedParentOrigin = searchParams.get("parent_origin");
    if (requestedParentOrigin) url.searchParams.set("parent_origin", requestedParentOrigin);
    return url.toString();
  }, [embedded, params?.sessionId, searchParams]);

  const doInitiate = useCallback(
    async (methodCode: string, phone?: string) => {
      if (!session || !params.sessionId) return;

      setInitiating(true);
      setInitiateError(null);

      try {
        const result = await initiatePayment({
          sessionId: params.sessionId,
          paymentMethod: methodCode,
          returnUrl: checkoutReturnUrl,
          customer: {
            name: customerData.name,
            email: customerData.email,
            ...(customerData.document ? { document: customerData.document } : {}),
            ...(phone ? { phone } : {}),
          },
        });

        setInitiateResult(result);

        if (isPhoneMethodCode(methodCode)) {
          setStep("awaiting");
        }
      } catch (err) {
        setInitiateError(err instanceof Error ? err.message : t("error.initiateFailed"));
        setSelectedMethod(null);
        setInitiateResult(null);
        setPhoneSubmitted(false);
      } finally {
        setInitiating(false);
      }
    },
    [checkoutReturnUrl, customerData, params.sessionId, session, t]
  );

  const handleSelectMethod = useCallback(
    (method: ApiPaymentMethod) => {
      if (!customerValid) return;
      setSelectedMethod(method);
      setInitiateResult(null);
      setInitiateError(null);
      setPhoneSubmitted(false);
      if (isInstantMethodCode(method.code)) void doInitiate(method.code);
    },
    [customerValid, doInitiate]
  );

  const handlePhoneSubmit = useCallback(
    (phone: string) => {
      if (!selectedMethod) return;
      setPhoneSubmitted(true);
      void doInitiate(selectedMethod.code, phone);
    },
    [doInitiate, selectedMethod]
  );

  const handleReset = useCallback(() => {
    setSelectedMethod(null);
    setInitiateResult(null);
    setInitiateError(null);
    setPhoneSubmitted(false);
    setStep("checkout");
  }, []);

  if (step === "loading") return <CheckoutSkeleton />;

  const brandColor = session?.primaryColor || "#111111";

  if (step === "error" || !session) {
    return (
      <CheckoutFrame embedded={embedded}>
        {!embedded && <MinimalHeader />}
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl border border-border/70 bg-white dark:bg-zinc-900 shadow-sm">
            <StatusScreen
              step="error"
              brandColor={brandColor}
              errorMessage={error || t("error.notFound")}
              onRetry={() => window.location.reload()}
            />
          </div>
        </main>
        {!embedded && <MinimalFooter />}
      </CheckoutFrame>
    );
  }

  if (step === "expired") {
    return (
      <CheckoutFrame embedded={embedded}>
        <CheckoutHeader
          session={session}
          brandColor={brandColor}
          embedded={embedded}
          onClose={() => postParent("CLOSED", parentOrigin)}
        />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl border border-border/70 bg-white dark:bg-zinc-900 shadow-sm">
            <StatusScreen step="expired" brandColor={brandColor} />
          </div>
        </main>
        {!embedded && <MinimalFooter />}
      </CheckoutFrame>
    );
  }

  if (step === "success") {
    const merchantReturnUrl = session.returnUrl || session.metadata?.returnUrl || undefined;
    return (
      <CheckoutFrame embedded={embedded}>
        <CheckoutHeader
          session={session}
          brandColor={brandColor}
          embedded={embedded}
          onClose={() => postParent("CLOSED", parentOrigin)}
        />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl border border-emerald-500/25 bg-white dark:bg-zinc-900 shadow-[0_18px_48px_-24px_rgba(16,185,129,0.28)]">
            <StatusScreen
              step="success"
              brandColor={brandColor}
              storeName={session.storeName}
              returnUrl={merchantReturnUrl}
            />
          </div>
        </main>
        {!embedded && <MinimalFooter />}
      </CheckoutFrame>
    );
  }

  if (step === "processing" || step === "awaiting" || step === "cancelled") {
    return (
      <CheckoutFrame embedded={embedded}>
        <CheckoutHeader
          session={session}
          brandColor={brandColor}
          embedded={embedded}
          onClose={() => postParent("CLOSED", parentOrigin)}
        />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl border border-border/70 bg-white dark:bg-zinc-900 shadow-sm">
            <StatusScreen
              step={step}
              brandColor={brandColor}
              storeName={session.storeName}
              onRetry={handleReset}
            />
          </div>
        </main>
        {!embedded && <MinimalFooter />}
      </CheckoutFrame>
    );
  }

  const amountText = formatCurrency(session.amount, session.currency);
  const checkoutData: CheckoutData | null = initiateResult?.checkoutData ?? null;
  const stripeData = checkoutData && isStripeCheckoutData(checkoutData) ? checkoutData : null;
  const multibancoData =
    checkoutData && isMultibancoCheckoutData(checkoutData) ? checkoutData : null;
  const pixData = checkoutData && isPixCheckoutData(checkoutData) ? checkoutData : null;
  const isLocked = initiating || Boolean(initiateResult) || phoneSubmitted;
  const initialName = String(session.metadata?.customerName ?? "");
  const initialEmail = String(session.metadata?.customerEmail ?? "");

  const paymentColumn = (
    <div className="space-y-4 sm:space-y-5">
      <CustomerBlock
        key={`${session.sessionId}:${initialName}:${initialEmail}`}
        brandColor={brandColor}
        initialName={initialName}
        initialEmail={initialEmail}
        requireDocument={false}
        onValidityChange={handleCustomerValidityChange}
      />

      <PaymentWall
        paymentMethods={session.paymentMethods ?? []}
        enabled={customerValid}
        selectedMethodCode={selectedMethod?.code ?? null}
        locked={isLocked}
        onSelectMethod={handleSelectMethod}
        brandColor={brandColor}
      />

      <AnimatePresence>
        {initiating && (
          <motion.div
            className="rounded-2xl border border-border/70 bg-white dark:bg-zinc-900 p-8 flex flex-col items-center justify-center space-y-4 shadow-sm"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div
              className="h-10 w-10 rounded-full border-2 border-t-transparent animate-spin"
              style={{
                borderColor: "#10b98140",
                borderTopColor: "#10b981",
              }}
            />
            <p className="text-sm font-medium text-muted-foreground">{t("initiate.processing")}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {initiateError && !initiating && (
          <motion.div
            className="rounded-2xl border border-destructive/30 bg-destructive/[0.04] p-4 sm:p-5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <p className="text-sm font-medium text-destructive">{initiateError}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-3 h-9 text-xs gap-1.5 rounded-lg"
              onClick={handleReset}
            >
              <RotateCcw className="h-3 w-3" />
              {t("error.tryAgain")}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {selectedMethod &&
          isPhoneMethodCode(selectedMethod.code) &&
          !initiating &&
          step === "checkout" && (
            <motion.div
              key="phone-payment"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <PhonePayment
                method={selectedMethod.code}
                brandColor={brandColor}
                onSubmit={handlePhoneSubmit}
                isSubmitting={initiating}
                isWaiting={phoneSubmitted}
              />
            </motion.div>
          )}

        {selectedMethod && stripeData && !initiating && (
          <motion.div
            key={`stripe-${selectedMethod.code}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <CardPayment
              clientSecret={stripeData.clientSecret}
              publicKey={stripeData.publicKey}
              returnUrl={checkoutReturnUrl || window.location.href}
              brandColor={brandColor}
              amount={amountText}
            />
          </motion.div>
        )}

        {selectedCode === "pix" && pixData && !stripeData && !initiating && (
          <motion.div
            key="pix-payment"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <AsyncPayment
              data={pixData}
              session={session}
              brandColor={brandColor}
              variant="pix"
              onClose={handleReset}
            />
          </motion.div>
        )}

        {selectedCode === "multibanco" && multibancoData && !stripeData && !initiating && (
          <motion.div
            key="multibanco-payment"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <AsyncPayment
              data={multibancoData}
              session={session}
              brandColor={brandColor}
              variant="multibanco"
              onClose={handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <CheckoutFrame embedded={embedded}>
      <CheckoutHeader
        session={session}
        brandColor={brandColor}
        embedded={embedded}
        onClose={() => postParent("CLOSED", parentOrigin)}
      />

      <main className={`flex-1 px-4 sm:px-6 ${embedded ? "py-4 sm:py-5" : "py-6 sm:py-10"}`}>
        {embedded ? (
          <div className="max-w-xl mx-auto w-full space-y-4">
            <OrderBlock
              session={session}
              brandColor={brandColor}
              onExpire={() => setStep("expired")}
            />
            {paymentColumn}
          </div>
        ) : (
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left column: Order Summary (sticky on desktop) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <OrderBlock
                session={session}
                brandColor={brandColor}
                onExpire={() => setStep("expired")}
              />
            </div>

            {/* Right column: Focused Payment Flow */}
            <div className="lg:col-span-7">{paymentColumn}</div>
          </div>
        )}
      </main>

      {!embedded && <MinimalFooter />}
    </CheckoutFrame>
  );
}

function CheckoutFrame({ embedded, children }: { embedded: boolean; children: React.ReactNode }) {
  return (
    <div
      className={`${embedded ? "min-h-[100dvh]" : "min-h-screen"} flex flex-col bg-slate-50/80 dark:bg-zinc-950 text-foreground`}
    >
      {!embedded && (
        <div className="h-[2px] w-full bg-gradient-to-r from-lime-400 via-emerald-500 to-teal-500 shrink-0" />
      )}
      {children}
    </div>
  );
}

function MinimalHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 dark:bg-zinc-950/85 border-b border-border/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <XPayLogo variant="compact" size="sm" />
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.06] px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
            <Lock className="h-3 w-3" />
            <span className="hidden sm:inline">TLS 256-bit</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function CheckoutHeader({
  session,
  brandColor,
  embedded,
  onClose,
}: {
  session: CheckoutSession;
  brandColor: string;
  embedded: boolean;
  onClose: () => void;
}) {
  const { t } = useI18n();

  const handleClose = useCallback(() => {
    if (embedded) {
      onClose();
      return;
    }
    if (session.returnUrl) {
      window.location.assign(session.returnUrl);
      return;
    }
    if (window.history.length > 1) window.history.back();
  }, [embedded, onClose, session.returnUrl]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 dark:bg-zinc-950/85 border-b border-border/50">
      <div
        className={`${embedded ? "max-w-xl" : "max-w-5xl"} mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            className="h-8 w-8 p-0 shrink-0 text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg"
            aria-label={t("header.close")}
          >
            <X className="h-4 w-4" />
          </Button>

          {session.logoUrl ? (
            <img
              src={session.logoUrl}
              alt={session.storeName}
              className="h-7 w-auto max-w-[140px] object-contain"
            />
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-[10px] shrink-0 tracking-tight shadow-xs"
                style={{ backgroundColor: brandColor }}
              >
                {session.storeName.slice(0, 2).toUpperCase()}
              </div>
              <span className="font-semibold text-sm text-foreground truncate">
                {session.storeName}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSelector />
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.06] px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t("header.secure")}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function MinimalFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-auto border-t border-border/50 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <span>{t("footer.poweredBy")}</span>
          <XPayLogo variant="compact" size="xs" animated={false} />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1">
            <Lock className="h-3 w-3 text-emerald-600 dark:text-lime-400" />
            {t("trust.tls")}
          </span>
          <span className="text-border">•</span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-emerald-600 dark:text-lime-400" />
            {t("trust.pci")}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutSkeleton />}>
      <I18nProvider>
        <CheckoutPageInner />
      </I18nProvider>
    </Suspense>
  );
}
