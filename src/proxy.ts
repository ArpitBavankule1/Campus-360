import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Security headers applied at the edge
const SECURITY_HEADERS: Record<string, string> = {
  "X-DNS-Prefetch-Control": "on",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-XSS-Protection": "1; mode=block",
  "Permissions-Policy": "camera=(self), microphone=(), geolocation=(self)",
};

// High-speed IP rate tracker for edge DDoS mitigation (limits bursts to 500 req/min per IP)
const ipTracker = new Map<string, { count: number; resetAt: number }>();

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rate guard for API routes under load
  if (pathname.startsWith("/api/")) {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const now = Date.now();
    let record = ipTracker.get(ip);

    if (!record || now > record.resetAt) {
      record = { count: 1, resetAt: now + 60000 };
      ipTracker.set(ip, record);
    } else {
      record.count++;
    }

    if (record.count > 500) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          error: "Too many concurrent requests. Rate limit exceeded.",
          retryAfter: 1,
        }),
        {
          status: 429,
          headers: {
            "Content-Type": "application/json",
            "Retry-After": "1",
            "X-RateLimit-Limit": "500",
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }
  }

  // Execute session and role-based protection
  const response = await updateSession(request);

  // Attach enterprise security headers to all proxy responses
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(key, value);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
