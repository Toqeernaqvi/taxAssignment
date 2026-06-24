"use client";

import { useState } from "react";
import { AssistantExampleQuestions } from "@/components/assistant/AssistantExampleQuestions";
import { AssistantInput } from "@/components/assistant/AssistantInput";
import { AssistantMessage, type ChatMessage } from "@/components/assistant/AssistantMessage";
import { Card } from "@/components/ui/Card";
import type { AssistantResponse } from "@/types/assistant";

const initialAssistantMessage: ChatMessage = {
  id: "initial-assistant-message",
  role: "assistant",
  content:
    "Hi, I can help you choose between the configured tax software products. Tell me about your filing type, income sources, deductions, or help preference.",
};

export function AssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialAssistantMessage]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitQuestion(questionOverride?: string) {
    const question = (questionOverride ?? inputValue).trim();

    if (!question || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: question,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInputValue("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(errorBody?.error ?? "The assistant could not answer that question.");
      }

      const assistantResponse = (await response.json()) as AssistantResponse;
      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: assistantResponse.answer,
        response: assistantResponse,
      };

      setMessages((currentMessages) => [...currentMessages, assistantMessage]);
    } catch (caughtError) {
      const message =
        caughtError instanceof Error
          ? caughtError.message
          : "The assistant could not answer that question.";
      setError(message);
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: createMessageId(),
          role: "assistant",
          content: "I could not answer that product guidance question right now. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <Card className="overflow-hidden p-0">
        <div className="border-b border-slate-200 px-5 py-4">
          <p className="font-semibold text-slate-950">Product guidance chat</p>
          <p className="mt-1 text-sm text-slate-500">
            Answers are generated from configured product data and recommendation rules.
          </p>
        </div>
        <div
          className="max-h-[680px] min-h-[420px] space-y-5 overflow-y-auto bg-slate-50 px-4 py-5 sm:px-6"
          aria-live="polite"
        >
          {messages.map((message) => (
            <AssistantMessage key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="text-sm font-medium text-slate-500">Assistant is checking the product rules...</div>
          )}
        </div>
        <AssistantInput
          value={inputValue}
          onChange={setInputValue}
          onSubmit={() => void submitQuestion()}
          isLoading={isLoading}
          error={error}
        />
      </Card>

      <div className="space-y-5">
        <Card
          title="Example questions"
          description="Select an example to submit it directly."
        >
          <AssistantExampleQuestions onSelect={(question) => void submitQuestion(question)} disabled={isLoading} />
        </Card>
        <Card
          title="Assistant boundaries"
          description="The assistant can compare products, explain configured features, and run product-selection rules. It cannot provide tax, legal, financial, accounting, or professional advice."
          footer={
            <div className="grid gap-2">
              <a className="text-sm font-semibold text-brand-700 hover:text-brand-800" href="/recommend">
                Open recommendation wizard
              </a>
              <a className="text-sm font-semibold text-brand-700 hover:text-brand-800" href="/compare">
                Compare all products
              </a>
            </div>
          }
        />
      </div>
    </div>
  );
}

function createMessageId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
