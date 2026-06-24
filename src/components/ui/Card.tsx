import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  title?: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  hover?: boolean;
  className?: string;
};

export function Card({
  title,
  description,
  children,
  footer,
  hover = false,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-slate-200 bg-white p-6 shadow-sm",
        hover && "transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft",
        className,
      )}
    >
      {(title || description) && (
        <div className="mb-4">
          {title && <h3 className="text-lg font-semibold text-slate-950">{title}</h3>}
          {description && <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>}
        </div>
      )}
      {children}
      {footer && <div className="mt-6 border-t border-slate-100 pt-4">{footer}</div>}
    </div>
  );
}
