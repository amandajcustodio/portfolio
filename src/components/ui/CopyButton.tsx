"use client";

import { useEffect, useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import { useLocale } from "@/lib/preferences";

export default function CopyButton({ value }: { value: string }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // clipboard blocked: nothing to do
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${copied ? t.contact.copied : t.contact.copy}: ${value}`}
      title={copied ? t.contact.copied : t.contact.copy}
      className="relative rounded-md p-1.5 text-muted transition-colors hover:text-pink-150"
    >
      {copied ? <LuCheck className="size-5 text-green-500" /> : <LuCopy className="size-5" />}
      <span aria-live="polite" className="sr-only">
        {copied ? t.contact.copied : ""}
      </span>
    </button>
  );
}
