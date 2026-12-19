import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date) {
  return Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}

/** Rough reading time from raw Markdown/HTML, at ~200 words per minute. */
export function readingTime(text: string) {
  const words = text.replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export type InlineSegment = { text: string; href?: string; strong?: boolean };

/**
 * Splits a sentence into text, link and emphasis segments. Supports a small
 * Markdown subset: [text](/path), **bold**, and a bold link **[text](/path)**.
 */
export function parseInlineLinks(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  const pattern =
    /\*\*\[([^\]]+)\]\(([^)\s]+)\)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) segments.push({ text: text.slice(last, match.index) });
    if (match[1]) segments.push({ text: match[1], href: match[2], strong: true });
    else if (match[3]) segments.push({ text: match[3], href: match[4] });
    else segments.push({ text: match[5], strong: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

const monthYear = (date: Date) =>
  date.toLocaleString("en-US", { month: "short", year: "numeric" });

/** "Jul 2024 – Present", "Feb 2023 – May 2024". */
export function dateRange(startDate: Date, endDate?: Date | string): string {
  let end = "Present";
  if (endDate instanceof Date) end = monthYear(endDate);
  else if (endDate && !/^(current|present|now)$/i.test(endDate.trim())) end = endDate;
  return `${monthYear(startDate)} – ${end}`;
}
