import type { LucideIcon } from "lucide-react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-sm rounded-xl border border-dashed border-slate-200 bg-white px-lg py-3xl text-center",
        className,
      )}
    >
      {Icon && (
        <div className="mb-sm flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-low">
          <Icon className="h-6 w-6 text-on-surface-variant" aria-hidden />
        </div>
      )}
      <p className="text-headline-md">{title}</p>
      {description && (
        <p className="max-w-sm text-body-sm text-on-surface-variant">{description}</p>
      )}
      {action && <div className="mt-sm">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description = "Please try again. If the problem persists, contact support.",
  onRetry,
  className,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center gap-sm rounded-xl border border-error-container bg-error-container/20 px-lg py-2xl text-center",
        className,
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error-container">
        <AlertTriangle className="h-6 w-6 text-on-error-container" aria-hidden />
      </div>
      <p className="text-headline-md">{title}</p>
      <p className="max-w-sm text-body-sm text-on-surface-variant">{description}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
