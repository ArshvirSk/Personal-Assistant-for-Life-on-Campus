"use client";

import { AlertCircle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0f172a] px-4 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 mb-6">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-white">
            Critical System Error
          </h2>
          <p className="mb-8 max-w-md text-gray-400">
            A critical error has occurred. We have been notified and are working on a fix.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => reset()}
              className="rounded-full bg-[#6366F1] px-6 py-3 font-semibold text-white transition-all hover:bg-[#4f46e5]"
            >
              Attempt Recovery
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
