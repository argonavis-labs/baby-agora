"use client";

import Link from "next/link";
import { useState } from "react";

interface InfoBannerProps {
  text: string;
  href: string;
}

export default function InfoBanner({ text, href }: InfoBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3 mb-4 bg-neutral border border-line rounded-xl">
      <div className="flex items-center gap-3">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-secondary flex-shrink-0">
          <rect x="2" y="3" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M6 7H14M6 10H14M6 13H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <Link href={href} className="text-sm text-primary hover:underline">
          {text}
        </Link>
      </div>
      <button 
        onClick={() => setDismissed(true)}
        className="text-tertiary hover:text-secondary p-1"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}


