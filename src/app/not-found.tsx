import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-md px-md text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-container-low">
        <SearchX className="h-8 w-8 text-on-surface-variant" />
      </div>
      <h1 className="text-headline-lg">Page not found</h1>
      <p className="max-w-sm text-body-md text-on-surface-variant">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Button asChild size="lg">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
