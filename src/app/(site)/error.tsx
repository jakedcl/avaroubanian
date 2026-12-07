'use client';

import { useEffect } from 'react';

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[site]', error);
  }, [error]);

  return (
    <div className="pb-12">
      <h1 className="font-serif text-[28px] font-medium leading-tight tracking-tight text-neutral-950 md:text-[32px]">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-neutral-600">
        Content could not be loaded right now. If this keeps happening, try again in a few minutes.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
      >
        Try again
      </button>
    </div>
  );
}