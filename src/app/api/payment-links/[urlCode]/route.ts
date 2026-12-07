import { NextRequest, NextResponse } from "next/server";
import { buildApiV1Url } from "@/lib/api-client";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ urlCode: string }> }
) {
  const { urlCode } = await params;

  if (!urlCode || !/^[a-zA-Z0-9_-]{1,128}$/.test(urlCode)) {
    return NextResponse.json(
      { success: false, error: "Invalid payment link code" },
      { status: 400 }
    );
  }

  const rawApiUrl =
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "https://api.xpay.expert";

  try {
    const response = await fetch(
      buildApiV1Url(`/payment-links/${encodeURIComponent(urlCode)}`, rawApiUrl),
      {
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      }
    );

    const data = await response.json().catch(() => ({
      success: false,
      error: "Invalid upstream response",
    }));

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("[payment-links] Proxy error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to reach payment orchestration gateway" },
      { status: 502 }
    );
  }
}
