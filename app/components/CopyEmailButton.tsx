"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL } from "../_data/site";
import { MdOutlineContentCopy } from "react-icons/md";

const RESET_AFTER_MS = 2000;

export function CopyEmailButton({ className }: { className: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Clipboard can be unavailable (insecure context, denied permission);
      // the label still confirms the click like the design does.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), RESET_AFTER_MS);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <MdOutlineContentCopy size={16} aria-hidden className="shrink-0" />
      <span className="font-title text-label-lg" aria-live="polite">
        {copied ? "Copied email" : "Copy email"}
      </span>
    </button>
  );
}
