import React from "react";

/**
 * Renders 1-N inline content images for a Generic section as a responsive
 * row (1 col on mobile, 2 cols at md, up to 3 cols at lg). Used for the
 * "About-style split" and the home tile-grid where the source page has
 * multiple supporting photos alongside the text.
 */
export function GenericInlineImages({
  images,
  className = "",
}: {
  images: string[] | undefined;
  className?: string;
}) {
  if (!images || images.length === 0) return null;
  const cols =
    images.length === 1 ? "grid-cols-1" : images.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div
      className={`grid gap-4 ${cols} ${className}`}
      role="list"
    >
      {images.slice(0, 6).map((url, i) => (
        <div
          key={`${url}-${i}`}
          role="listitem"
          className="overflow-hidden rounded-lg border border-[var(--accent)]/30 bg-[var(--bg)]"
        >
          <img
            src={url}
            alt=""
            className="block h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}
    </div>
  );
}
