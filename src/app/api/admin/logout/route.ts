import { NextResponse } from "next/server";
import { adminAuthCookieName } from "@/lib/adminAuth";

export async function POST() {
  const response = NextResponse.json({ success: true });

  response.cookies.set({
    name: adminAuthCookieName,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
