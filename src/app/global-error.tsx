"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-md px-md text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-error-container">
            <AlertTriangle className="h-8 w-8 text-on-error-container" />
          </div>
          <h1 className="text-headline-lg">Something went wrong</h1>
          <p className="max-w-sm text-body-md text-on-surface-variant">
            An unexpected error occurred. Please try again.
          </p>
          <Button size="lg" onClick={() => reset()}>
            Try again
          </Button>
        </div>
      </body>
    </html>
  );
}
