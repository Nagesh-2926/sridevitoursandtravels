"use client";

import type { Dictionary } from "@/i18n/dictionaries/en";

type Copy = Pick<Dictionary["enquiry"]["draft"], "confirmSent" | "confirmSentNote">;

export function DraftSubmissionConfirmation({
  copy,
  onConfirm,
}: {
  copy: Copy;
  onConfirm: () => void;
}) {
  return (
    <div className="mt-3 flex flex-col items-start gap-2 border-t border-white/10 pt-3">
      <p className="text-xs leading-relaxed text-mist">{copy.confirmSentNote}</p>
      <button
        type="button"
        onClick={onConfirm}
        className="inline-flex min-h-11 items-center rounded-full border border-success/45 bg-success/10 px-4 text-xs font-semibold text-white transition-colors hover:border-success hover:bg-success/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {copy.confirmSent}
      </button>
    </div>
  );
}
