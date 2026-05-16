/**
 * BulletList shared section — structured heading + bullet items + optional body/CTA.
 */

import React from "react";
import { useLocation } from "react-router-dom";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";

export type BulletListEntry = {
  id?: string;
  pageId?: string;
  heading: string;
  items: string[];
  body?: string;
  ctaText?: string;
  ctaLink?: string;
};

export type BulletListSectionProps = {
  heading: string;
  items: string[];
  body?: string;
  ctaText?: string;
  ctaLink?: string;
  anchorId?: string;
};

export function BulletListSection({
  heading,
  items,
  body,
  ctaText,
  ctaLink,
  anchorId,
}: BulletListSectionProps) {
  if (!heading || !items?.length) return null;

  return (
    <section
      id={anchorId}
      className={`w-full bg-[var(--bg)] py-12 md:py-16 mb-12 md:mb-16 ${CONTENT_PADDING_X}`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6 text-center`}>{heading}</h2>
        <ul className="mx-auto mb-6 max-w-2xl list-disc space-y-3 pl-6 text-base text-[var(--text)] md:text-lg">
          {items.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
        {body ? (
          <p className="mx-auto mb-6 max-w-2xl text-base text-[var(--text)] opacity-90 md:text-lg">
            {body}
          </p>
        ) : null}
        {ctaText && ctaLink ? (
          <div className="text-center">
            <a
              href={ctaLink}
              className="inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90 md:text-base"
            >
              {ctaText}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}

interface BulletListProps {
  siteData: {
    bulletLists?: BulletListEntry[];
    sectionTokens?: Record<string, unknown>;
  };
}

/** Renders all bullet list entries for the current page from siteData. */
export function BulletList({ siteData }: BulletListProps) {
  const location = useLocation();
  const currentPageId = location.pathname === "/" ? "home" : location.pathname.slice(1);

  const lists = (siteData?.bulletLists ?? []).filter((bl) => {
    if (!bl.pageId) return true;
    return bl.pageId === currentPageId;
  });

  if (lists.length === 0) return null;

  const styleVars = getSectionStyleVars(
    (siteData.sectionTokens as Record<string, unknown> | undefined)?.bulletList as
      | Record<string, string>
      | undefined
  );

  return (
    <>
      {lists.map((list, index) => (
        <div key={list.id || `${list.heading}-${index}`} style={styleVars}>
          <BulletListSection
            heading={list.heading}
            items={list.items}
            body={list.body}
            ctaText={list.ctaText}
            ctaLink={list.ctaLink}
            anchorId={list.id || `bullet-list-${index}`}
          />
        </div>
      ))}
    </>
  );
}
