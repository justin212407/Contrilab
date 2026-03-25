import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Handle CORS for API routes with stricter controls
  if (pathname.startsWith("/api/")) {
    const allowedOrigins = [
      "http://localhost:3000",
      "https://localhost:3000",
      "https://contrilab.in",
      "https://www.contrilab.in",
      process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, ""),
      process.env.BETTER_AUTH_URL?.replace(/\/$/, ""),
      process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "",
    ].filter(Boolean);

    const origin = request.headers.get("origin");
    const referer = request.headers.get("referer");

    // More strict validation for production
    if (process.env.NODE_ENV === "production") {
      const validOrigins = allowedOrigins.filter((o): o is string => Boolean(o));
      const isValidOrigin = origin && validOrigins.includes(origin);
      const isValidReferrer = referer && validOrigins.some((allowed: string) => referer.startsWith(allowed));

      // Block requests without proper origin/referrer for sensitive API routes
      if (pathname.startsWith("/api/organizations/") && !isValidOrigin && !isValidReferrer) {
        // Allow auth routes to work properly
        if (!pathname.startsWith("/api/auth/")) {
          return NextResponse.json({ error: "Access denied" }, { status: 403 });
        }
      }
    }

    const allowedOrigin = allowedOrigins.includes(origin || "") ? origin : null;

    // Handle preflight requests
    if (request.method === "OPTIONS") {
      return new NextResponse(null, {
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": allowedOrigin || "*",
          "Access-Control-Allow-Credentials": "true",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With, Cookie",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    // Add CORS headers to API responses
    const response = NextResponse.next();
    if (allowedOrigin) {
      response.headers.set("Access-Control-Allow-Origin", allowedOrigin);
      response.headers.set("Access-Control-Allow-Credentials", "true");
      response.headers.set("Vary", "Origin");
    }

    return response;
  }

  const protectedRoutes: string[] = [];
  const authRoutes = ["/auth/signin", "/auth/signup"];

  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    try {
      const sessionToken = request.cookies.get("better-auth.session_token");

      if (!sessionToken) {
        return NextResponse.redirect(new URL("/auth/signin", request.url));
      }

      const verifyResponse = await fetch(new URL("/api/auth/session", request.url), {
        headers: {
          cookie: request.headers.get("cookie") || "",
        },
      });

      if (!verifyResponse.ok) {
        return NextResponse.redirect(new URL("/auth/signin", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/auth/signin", request.url));
    }
  }

  if (authRoutes.some((route) => pathname.startsWith(route))) {
    try {
      const sessionToken = request.cookies.get("better-auth.session_token");

      if (sessionToken) {
        const verifyResponse = await fetch(new URL("/api/auth/session", request.url), {
          headers: {
            cookie: request.headers.get("cookie") || "",
          },
        });

        if (verifyResponse.ok) {
          return NextResponse.redirect(new URL("/", request.url));
        }
      }
    } catch {
      // Continue to auth page if session check fails
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths including API routes for CORS handling
     * Exclude only:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
};
