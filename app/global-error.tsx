'use client';

import React from 'react';
import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen flex items-center justify-center bg-[#FBF7F1] text-[#1F1A16] p-6 font-sans">
        <div className="max-w-md text-center space-y-5 rounded-2xl border border-[#DFD1C0] bg-[#F3EADD] p-8">
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="text-sm text-[#6B6057]">
            An unexpected error occurred. You can retry or return to the home page.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-xl bg-[#C2491D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8E3315]"
            >
              Try again
            </button>
            <Link
              href="/"
              className="rounded-xl border border-[#DFD1C0] bg-[#FBF7F1] px-5 py-2.5 text-sm font-semibold"
            >
              Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
