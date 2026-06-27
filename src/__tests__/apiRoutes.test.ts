import { describe, expect, it } from "vitest";
import { POST as postAdminLogin } from "@/app/api/admin/login/route";
import { POST as postAssistant } from "@/app/api/assistant/route";
import { GET as getProducts } from "@/app/api/products/route";
import { POST as postRecommend } from "@/app/api/recommend/route";

const validRecommendationAnswers = {
  filingType: "personal",
  incomeSources: ["salaryIncome"],
  deductionsOrExpenses: ["donations"],
  helpPreference: "fileMyself",
  companyRevenue: null,
};

function jsonRequest(body: unknown): Request {
  return new Request("http://localhost/api/test", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
  });
}

function rawJsonRequest(body: string): Request {
  return new Request("http://localhost/api/test", {
    method: "POST",
    body,
    headers: { "Content-Type": "application/json" },
  });
}

describe("API routes", () => {
  it("sets an admin auth cookie for valid admin credentials", async () => {
    const response = await postAdminLogin(
      jsonRequest({ email: "admin@gmail.com", password: "admin123" }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("set-cookie")).toContain("taxwise_admin_auth=authenticated");
  });

  it("returns 401 for invalid admin credentials", async () => {
    const response = await postAdminLogin(
      jsonRequest({ email: "admin@gmail.com", password: "wrong-password" }),
    );
    const payload = await response.json();

    expect(response.status).toBe(401);
    expect(payload.error).toBe("Invalid admin credentials.");
  });

  it("returns products", async () => {
    const response = await getProducts();
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.products).toHaveLength(8);
  });

  it("returns a recommendation for valid input", async () => {
    const response = await postRecommend(jsonRequest(validRecommendationAnswers));
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.recommendedProductId).toBe("deluxe");
  });

  it("returns 400 for invalid recommendation input", async () => {
    const response = await postRecommend(jsonRequest({ ...validRecommendationAnswers, incomeSources: [] }));
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.errors).toContain("At least one income source is required.");
  });

  it("returns 400 for unsupported recommendation values", async () => {
    const response = await postRecommend(
      jsonRequest({ ...validRecommendationAnswers, incomeSources: ["unsupportedIncome"] }),
    );
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.errors).toContain("One or more income sources are not supported.");
  });

  it("returns 400 for malformed recommendation JSON", async () => {
    const response = await postRecommend(rawJsonRequest("{"));
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.errors).toContain("Invalid JSON payload.");
  });

  it("returns a structured assistant response", async () => {
    const response = await postAssistant(jsonRequest({ question: "Which product supports donations?" }));
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.answer).toEqual(expect.any(String));
    expect(payload.disclaimer).toContain("general product guidance");
  });

  it("returns 400 for empty assistant questions", async () => {
    const response = await postAssistant(jsonRequest({ question: "   " }));
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.error).toBe("Question cannot be empty.");
  });

  it("returns 400 for malformed assistant JSON", async () => {
    const response = await postAssistant(rawJsonRequest("{"));
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.error).toBe("Invalid JSON payload.");
  });

  it("returns a safety assistant response", async () => {
    const response = await postAssistant(jsonRequest({ question: "Can you guarantee I will get a refund?" }));
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.intent).toBe("safety");
  });
});
