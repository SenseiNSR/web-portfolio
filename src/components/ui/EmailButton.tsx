"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

// mailto: links silently do nothing on machines without a default mail app
// (very common on Windows), so the email button also offers Gmail compose and
// copy-to-clipboard as reliable fallbacks.
export function EmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-stretch gap-2">
      <a
        href={gmail}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-metallic-100 px-4 py-2.5 text-sm font-semibold text-graphite-950 transition-transform hover:-translate-y-0.5 hover:bg-white"
      >
        <Mail className="h-4 w-4" />
        <span>{email}</span>
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-metallic-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
      >
        {copied ? <Check className="h-4 w-4 text-steel-400" /> : <Copy className="h-4 w-4" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-metallic-300 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-metallic-100"
      >
        Mail app
      </a>
    </div>
  );
}
