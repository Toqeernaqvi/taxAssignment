import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET() {
  try {
    return NextResponse.json({ products });
  } catch {
    return NextResponse.json(
      { error: "Unable to load product configuration." },
      { status: 500 },
    );
  }
}
