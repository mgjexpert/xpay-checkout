// ── XPay Expert Backend API Client ──

import type { LoginRequest, LoginResponse } from "@/types/auth";
import { buildApiV1Url } from "@/lib/api-client";

const v1 = (endpoint: string) => buildApiV1Url(endpoint);

// ── Auth ──

export async function loginRequest(
  credentials: LoginRequest
): Promise<LoginResponse["data"]> {
  const res = await fetch(v1("/auth/login"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const json: LoginResponse = await res.json();

  if (!res.ok || !json.success) {
    throw new Error(
      (json as unknown as { error?: string; message?: string }).error ||
        (json as unknown as { error?: string; message?: string }).message ||
        "Credenciais inválidas"
    );
  }

  return json.data;
}

// ── V3 Initiate Payment (re-exports api-client for unified access) ──

export { getSession, initiatePayment } from "@/lib/api-client";
export type { InitiatePaymentRequest, NormalisedInitiateResult } from "@/types/checkout";