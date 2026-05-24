"use client";

import { AlertCircle } from "lucide-react";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service in production
    console.error(error);
  }, [error]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 mb-6">
        <AlertCircle className="h-10 w-10 text-red-500" />
      </div>
      <h2 className="mb-2 text-3xl font-bold tracking-tight text-foreground">
        Something went wrong!
      </h2>
      <p className="mb-8 max-w-md text-muted-foreground">
        We encountered an unexpected error while trying to process your request. 
        Our team has been notified.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => window.location.href = '/'}
          className="rounded-full border border-border bg-background px-6 py-3 font-semibold text-foreground transition-all hover:bg-secondary"
        >
          Return Home
        </button>
        <button
          onClick={() => reset()}
          className="rounded-full bg-[#6366F1] px-6 py-3 font-semibold text-white transition-all hover:bg-[#4f46e5]"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
