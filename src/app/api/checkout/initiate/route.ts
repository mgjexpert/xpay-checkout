import { NextRequest, NextResponse } from "next/server";
import { buildApiV1Url } from "@/lib/api-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload" },
        { status: 400 }
      );
    }

    const rawApiUrl =
      process.env.API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "https://api.xpay.expert";

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    const idempotencyKey =
      request.headers.get("idempotency-key") ||
      request.headers.get("x-idempotency-key");
    if (idempotencyKey) {
      headers["Idempotency-Key"] = idempotencyKey;
    }

    const response = await fetch(buildApiV1Url("/checkout/initiate", rawApiUrl), {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json().catch(() => ({
      success: false,
      error: "Invalid upstream response",
    }));

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("[checkout/initiate] Proxy error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to reach payment orchestration gateway" },
      { status: 502 }
    );
  }
}
