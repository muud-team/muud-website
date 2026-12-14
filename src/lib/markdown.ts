import { SITE_URL } from "@/lib/seo";

/**
 * Helpers for the plain-Markdown twins of the landing pages (/school.md,
 * /business.md, /health.md). They are English-only and built from the same
 * messages as the HTML pages, so agents and LLM crawlers get the facts without
 * layout or client code, and the two never drift apart.
 */

export const DEMO_URL = "https://calendar.app.google/eM6oThKNK9euEWmg7";

/** The Markdown twins, by audience: served path and the HTML page they mirror. */
export const MARKDOWN_PAGES = {
  school: { path: "/school.md", page: "colegios" },
  business: { path: "/business.md", page: "empresas" },
  health: { path: "/health.md", page: "salud" },
} as const;

export const markdownUrl = (key: keyof typeof MARKDOWN_PAGES) =>
  `${SITE_URL}${MARKDOWN_PAGES[key].path}`;

/** Message text as one line of prose: folds newlines and repeated spaces. */
export function text(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

/**
 * Tag handlers for `t.markup` that keep a rich-text message's words and drop its
 * tags (<highlight>, <strong>), so the HTML pages' rich copy reads as plain text.
 */
export const PLAIN_TAGS = {
  highlight: (chunks: string) => chunks,
  strong: (chunks: string) => chunks,
};

/**
 * A table cell: plain text with backslashes escaped first, then pipes, so a
 * cell can neither split the row nor swallow the escape that follows it.
 */
export function cell(s: string): string {
  return text(s).replace(/\\/g, "\\\\").replace(/\|/g, "\\|");
}

/** Joins lines into a document that ends with exactly one newline. */
export function doc(lines: (string | false | null | undefined)[]): string {
  return `${lines.filter((l): l is string => typeof l === "string").join("\n").trimEnd()}\n`;
}

export function markdownResponse(body: string, canonical: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": "en",
      // The HTML page is the canonical; this is an alternate representation.
      Link: `<${canonical}>; rel="canonical"`,
    },
  });
}
