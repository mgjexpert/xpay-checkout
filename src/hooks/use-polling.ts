"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { buildApiV1Url } from "@/lib/api-client";

interface UsePollingOptions {
  sessionId: string;
  /** Whether polling is active for the current checkout step */
  enabled?: boolean;
  /** How often to poll (ms) */
  interval?: number;
  /** Max number of polls before stopping */
  maxAttempts?: number;
  /** Callback on successful payment */
  onSuccess: () => void;
  /** Callback on failure/error (includes real provider decline message if available) */
  onError?: (err: string) => void;
  /** Callback on cancelled payment */
  onCancelled?: () => void;
  /** Callback on expired session */
  onExpired?: () => void;
}

interface UsePollingReturn {
  isPolling: boolean;
  attempts: number;
  stopPolling: () => void;
}

/**
 * Polls the session status until payment is confirmed or terminal state is reached.
 * Uses the GET /api/v1/checkout/session/:id endpoint.
 */
export function usePolling({
  sessionId,
  enabled = false,
  interval = 3000,
  maxAttempts = 100,
  onSuccess,
  onError,
  onCancelled,
  onExpired,
}: UsePollingOptions): UsePollingReturn {
  const [isPolling, setIsPolling] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const stoppedRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopPolling = useCallback(() => {
    stoppedRef.current = true;
    setIsPolling(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!enabled || !sessionId) {
      stopPolling();
      setAttempts(0);
      return;
    }

    stoppedRef.current = false;
    setIsPolling(true);
    setAttempts(0);

    let count = 0;

    async function poll() {
      if (stoppedRef.current) return;
      count++;
      setAttempts(count);

      if (count > maxAttempts) {
        stopPolling();
        onError?.("Polling timeout");
        return;
      }

      try {
        const res = await fetch(
          buildApiV1Url(`/checkout/session/${sessionId}`),
          { cache: "no-store" }
        );

        if (!res.ok) {
          return;
        }

        const raw = await res.json();
        const envelope = raw.data ?? raw;
        const status = String(envelope.status ?? "").toLowerCase();

        if (["paid", "completed", "succeeded"].includes(status)) {
          stopPolling();
          onSuccess();
          return;
        }

        if (status === "expired") {
          stopPolling();
          onExpired?.();
          return;
        }

        if (["cancelled", "canceled"].includes(status)) {
          stopPolling();
          if (onCancelled) {
            onCancelled();
          } else {
            onError?.("Status: cancelled");
          }
          return;
        }

        if (status === "failed") {
          stopPolling();
          const reason =
            envelope.failureReason ||
            envelope.errorMessage ||
            envelope.lastPaymentError ||
            envelope.metadata?.failureReason;
          onError?.(typeof reason === "string" && reason.trim() ? `Declined: ${reason.trim()}` : "Status: failed");
        }
      } catch {
        // Network blip — keep polling without crashing
      }
    }

    void poll();

    intervalRef.current = setInterval(() => {
      void poll();
    }, interval);

    return () => {
      stopPolling();
    };
  }, [
    enabled,
    sessionId,
    interval,
    maxAttempts,
    onSuccess,
    onError,
    onCancelled,
    onExpired,
    stopPolling,
  ]);

  return { isPolling, attempts, stopPolling };
}
