import { NextResponse } from "next/server";
import {
  adminAuthCookieName,
  adminAuthCookieValue,
  isValidAdminLogin,
} from "@/lib/adminAuth";

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body.ok || !isLoginPayload(body.value)) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  if (!isValidAdminLogin(body.value.email, body.value.password)) {
    return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });

  response.cookies.set({
    name: adminAuthCookieName,
    value: adminAuthCookieValue,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}

async function readJson(request: Request): Promise<
  | { ok: true; value: unknown }
  | { ok: false }
> {
  try {
    return { ok: true, value: await request.json() };
  } catch {
    return { ok: false };
  }
}

function isLoginPayload(value: unknown): value is { email: string; password: string } {
  if (!value || typeof value !== "object") {
    return false;
  }

  const payload = value as Record<string, unknown>;

  return typeof payload.email === "string" && typeof payload.password === "string";
}
