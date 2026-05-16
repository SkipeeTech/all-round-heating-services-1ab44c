/**
 * BrandList shared section.
 *
 * Renders `siteData.brandList = { title, lead, items: { label, href }[] }`.
 * Used when the source site has a "We work with…" section linking to external
 * manufacturer/partner pages. Renders nothing if no brandList is present.
 */

import React from "react";
import { CONTENT_PADDING_X } from "../layouts/constants";
import { getSectionStyleVars } from "../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../utils/sectionHeadingTypography";

type BrandItem = { label: string; href?: string };
type BrandListData = {
  title?: string;
  lead?: string;
  items?: BrandItem[];
};

interface BrandListProps {
  siteData: { brandList?: BrandListData; sectionTokens?: Record<string, unknown> };
  anchorId?: string;
}

export function BrandList({ siteData, anchorId = "brand-list" }: BrandListProps) {
  const data = siteData?.brandList;
  if (!data || !Array.isArray(data.items) || data.items.length === 0) return null;

  const styleVars = getSectionStyleVars(
    (siteData.sectionTokens as Record<string, unknown> | undefined)?.brandList as
      | Record<string, string>
      | undefined
  );

  return (
    <section
      id={anchorId}
      className={`w-full bg-[var(--bg)] py-12 md:py-16 mb-12 md:mb-16 ${CONTENT_PADDING_X}`}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="mx-auto w-full max-w-[1280px] text-center">
        {data.title ? (
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>{data.title}</h2>
        ) : null}
        {data.lead ? (
          <p className="mx-auto mb-8 max-w-2xl text-base text-[var(--text)] opacity-90 md:text-lg">
            {data.lead}
          </p>
        ) : null}
        <ul className="flex list-none flex-wrap items-center justify-center gap-3 p-0 m-0 md:gap-4">
          {data.items.map((item, index) => (
            <li key={`${item.label}-${index}`}>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border border-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--text)] no-underline transition-colors hover:bg-[var(--accent)] hover:text-white md:px-5 md:py-2.5 md:text-base"
                >
                  {item.label}
                </a>
              ) : (
                <span className="inline-block rounded-full border border-[var(--accent)]/40 px-4 py-2 text-sm font-medium text-[var(--text)] md:px-5 md:py-2.5 md:text-base">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
