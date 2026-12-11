import React from 'react';

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** Formats an ISO or YYYY-MM-DD timestamp into "Dec 11, 2026" without timezone drift. */
export function formatBlogDate(rawDate?: string | null): string | null {
  if (!rawDate) return null;
  const match = rawDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return rawDate.substring(0, 10);

  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthLabel = SHORT_MONTHS[monthIdx];

  if (!monthLabel || Number.isNaN(day)) {
    return rawDate.substring(0, 10);
  }

  return `${monthLabel} ${day}, ${year}`;
}

interface BlogMetaRowProps {
  category: string;
  readTimeMinutes: number;
  publishedAt?: string | null;
}

/** Shared structured metadata row for blog cards and detail headers. */
export default function BlogMetaRow({
  category,
  readTimeMinutes,
  publishedAt,
}: BlogMetaRowProps) {
  const formattedDate = formatBlogDate(publishedAt);

  return (
    <div className="spx-blog-meta-row">
      <span className="spx-blog-cat">{category}</span>
      <span className="spx-blog-meta-sep" aria-hidden="true">
        &middot;
      </span>
      <span className="spx-blog-meta-item">{readTimeMinutes} min read</span>
      {formattedDate && (
        <>
          <span className="spx-blog-meta-sep" aria-hidden="true">
            &middot;
          </span>
          <time
            className="spx-blog-meta-item"
            dateTime={publishedAt?.substring(0, 10)}
          >
            {formattedDate}
          </time>
        </>
      )}
    </div>
  );
}
