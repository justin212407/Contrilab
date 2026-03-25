import { auth } from "../../../lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { NextRequest, NextResponse } from "next/server";

const handler = toNextJsHandler(auth);

// Add CORS headers to all auth requests
function addCorsHeaders(response: Response, request: NextRequest): NextResponse {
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
  const allowedOrigin = allowedOrigins.includes(origin || "") ? origin : allowedOrigins[2]; // fallback to contrilab.in

  const nextResponse = new NextResponse(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });

  nextResponse.headers.set("Access-Control-Allow-Origin", allowedOrigin || "*");
  nextResponse.headers.set("Access-Control-Allow-Credentials", "true");
  nextResponse.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  nextResponse.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With, Cookie");

  return nextResponse;
}

export async function GET(request: NextRequest) {
  const response = await handler.GET(request);
  return addCorsHeaders(response, request);
}

export async function POST(request: NextRequest) {
  const response = await handler.POST(request);
  return addCorsHeaders(response, request);
}

export async function OPTIONS(request: NextRequest) {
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
  const allowedOrigin = allowedOrigins.includes(origin || "") ? origin : "https://contrilab.in";

  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": allowedOrigin || "*",
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With, Cookie",
    },
  });
}

// Disable Edge Runtime for better-auth
export const runtime = "nodejs";
