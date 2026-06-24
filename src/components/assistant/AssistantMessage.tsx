import { AssistantResultCard } from "@/components/assistant/AssistantResultCard";
import type { AssistantResponse } from "@/types/assistant";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  response?: AssistantResponse;
};

type AssistantMessageProps = {
  message: ChatMessage;
};

export function AssistantMessage({ message }: AssistantMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[92%] sm:max-w-[78%] ${isUser ? "text-right" : "text-left"}`}>
        <div
          className={
            isUser
              ? "rounded-lg bg-brand-700 px-4 py-3 text-sm leading-6 text-white"
              : "rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 shadow-sm"
          }
        >
          {message.content}
        </div>
        {!isUser && message.response && <AssistantResultCard response={message.response} />}
      </div>
    </div>
  );
}
