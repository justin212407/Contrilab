import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";

interface ProtectionOptions {
  requireAuth?: boolean;
  allowedOrigins?: string[];
  checkReferrer?: boolean;
  rateLimitKey?: string;
}

interface ProtectionResult {
  session?: {
    id: string;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null;
    userAgent?: string | null;
  };
  user?: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    createdAt: Date;
    updatedAt: Date;
  };
}

interface ExtendedNextRequest extends NextRequest {
  auth?: ProtectionResult;
}

// Rate limiting store (TODO: use Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 60; // 60 requests per minute

export class APIProtectionError extends Error {
  constructor(
    message: string,
    public status: number = 403
  ) {
    super(message);
    this.name = "APIProtectionError";
  }
}

export async function protectAPI(request: NextRequest, options: ProtectionOptions = {}): Promise<ProtectionResult> {
  const {
    requireAuth = false,
    allowedOrigins = [
      "https://contrilab.in",
      "https://www.contrilab.in",
      process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, ""),
    ].filter((origin): origin is string => Boolean(origin)),
    checkReferrer = true,
    rateLimitKey,
  } = options;

  // Origin/Referrer validation
  if (checkReferrer) {
    const origin = request.headers.get("origin");
    const referer = request.headers.get("referer");
    const userAgent = request.headers.get("user-agent");

    // Allow requests from our domains only
    const isValidOrigin =
      origin &&
      allowedOrigins.some(
        (allowed) => origin === allowed || origin.endsWith(`.${allowed.replace(/^https?:\/\//, "")}`)
      );

    const isValidReferrer = referer && allowedOrigins.some((allowed) => referer.startsWith(allowed));

    // Block requests without proper origin/referrer
    if (!isValidOrigin && !isValidReferrer) {
      // Allow browser preflight requests
      if (request.method === "OPTIONS") {
        return {};
      }

      // Block obvious bot/scraper user agents
      if (
        !userAgent ||
        userAgent.includes("curl") ||
        userAgent.includes("wget") ||
        userAgent.includes("python") ||
        userAgent.includes("node") ||
        userAgent.includes("axios") ||
        userAgent.includes("postman")
      ) {
        throw new APIProtectionError("Access denied: Invalid client", 403);
      }

      if (process.env.NODE_ENV !== "production") {
        console.warn("API access without proper origin/referrer in development mode");
      } else {
        throw new APIProtectionError("Access denied: Invalid origin", 403);
      }
    }
  }

  // Temporary Rate limiting
  if (rateLimitKey) {
    const clientIP = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
    const key = `${rateLimitKey}:${clientIP}`;
    const now = Date.now();

    const existing = rateLimitStore.get(key);
    if (existing && now < existing.resetTime) {
      if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
        throw new APIProtectionError("Rate limit exceeded", 429);
      }
      existing.count++;
    } else {
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + RATE_LIMIT_WINDOW,
      });
    }

    // Clean up old entries
    for (const [k, v] of rateLimitStore.entries()) {
      if (now >= v.resetTime) {
        rateLimitStore.delete(k);
      }
    }
  }

  if (requireAuth) {
    try {
      const session = await auth.api.getSession({ headers: request.headers });
      if (!session) {
        throw new APIProtectionError("Authentication required", 401);
      }
      return { session: session.session, user: session.user };
    } catch {
      throw new APIProtectionError("Invalid session", 401);
    }
  }

  return {};
}

export function withAPIProtection(
  handler: (request: ExtendedNextRequest, context?: Record<string, unknown>) => Promise<NextResponse>,
  options: ProtectionOptions = {}
) {
  return async (request: NextRequest, context?: Record<string, unknown>): Promise<NextResponse> => {
    try {
      const protectionResult = await protectAPI(request, options);

      // Add protection result to request for use in handler
      const extendedRequest = request as ExtendedNextRequest;
      extendedRequest.auth = protectionResult;

      return await handler(extendedRequest, context);
    } catch (error) {
      if (error instanceof APIProtectionError) {
        return NextResponse.json({ error: error.message }, { status: error.status });
      }

      console.error("API Protection Error:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  };
}
