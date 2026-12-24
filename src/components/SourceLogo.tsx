"use client";

import { useState } from "react";
import { getSourceBrand, sourceColor, sourceInitials } from "@/data/source-logos";

type Props = {
  name: string;
  url?: string;
  logo?: string;
  size?: number;
  className?: string;
};

/** Renders a publisher/reference logo with a clean monogram fallback. */
export function SourceLogo({ name, url, logo, size = 28, className = "" }: Props) {
  const [broken, setBroken] = useState(false);
  const brand = getSourceBrand(name, url);
  const src = logo ?? brand?.logo;

  if (src && !broken) {
    return (
      <span
        className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-md border border-slate-200 bg-white p-1 dark:border-slate-700 ${className}`}
        style={{ width: size + 8, height: size + 8 }}
        title={name}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          onError={() => setBroken(true)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-md text-[10px] font-black tracking-tight text-white ${className}`}
      style={{ width: size + 8, height: size + 8, backgroundColor: brand?.color ?? sourceColor(name) }}
      title={name}
      aria-label={`${name} logo`}
    >
      {brand?.initials ?? sourceInitials(name)}
    </span>
  );
}
