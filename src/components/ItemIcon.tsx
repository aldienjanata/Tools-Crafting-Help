"use client";

import { useState } from "react";
import { getAlbionItemIconUrl } from "@/lib/format";

interface ItemIconProps {
  itemId: string;
  alt: string;
  size?: number;
  className?: string;
}

export function ItemIcon({
  itemId,
  alt,
  size = 40,
  className = "",
}: ItemIconProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center rounded-lg bg-slate-800/90 border border-slate-700 text-[10px] font-bold text-amber-300 shrink-0 ${className}`}
        title={alt}
      >
        {itemId.slice(0, 2)}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={getAlbionItemIconUrl(itemId)}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`rounded-lg bg-slate-900/80 border border-slate-700/70 object-contain shrink-0 ${className}`}
    />
  );
}
