import { NextResponse } from "next/server";
import { getRecommendation } from "@/lib/recommendationEngine";
import {
  isRecommendationAnswers,
  validateRecommendationAnswers,
} from "@/lib/recommendationValidation";

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body.ok) {
    return NextResponse.json(
      {
        errors: ["Invalid JSON payload."],
        warnings: [],
      },
      { status: 400 },
    );
  }

  const validation = validateRecommendationAnswers(body.value);

  if (!validation.isValid || !isRecommendationAnswers(body.value)) {
    return NextResponse.json(
      {
        errors: validation.errors,
        warnings: validation.warnings,
      },
      { status: 400 },
    );
  }

  try {
    return NextResponse.json(getRecommendation(body.value));
  } catch {
    return NextResponse.json(
      {
        errors: ["Unable to generate a recommendation at this time."],
        warnings: [],
      },
      { status: 500 },
    );
  }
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
