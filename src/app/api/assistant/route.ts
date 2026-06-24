import { NextResponse } from "next/server";
import { answerAssistantQuestion } from "@/lib/assistantEngine";
import type { AssistantRequest } from "@/types/assistant";

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body.ok) {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!isAssistantRequestBody(body.value)) {
    return NextResponse.json({ error: "Question is required." }, { status: 400 });
  }

  const question = body.value.question.trim();

  if (!question) {
    return NextResponse.json({ error: "Question cannot be empty." }, { status: 400 });
  }

  try {
    return NextResponse.json(answerAssistantQuestion(question));
  } catch {
    return NextResponse.json(
      { error: "Unable to answer that product guidance question at this time." },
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

function isAssistantRequestBody(value: unknown): value is AssistantRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  return "question" in value && typeof value.question === "string";
}
