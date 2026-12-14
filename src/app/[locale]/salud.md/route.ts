import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localizedUrl } from "@/lib/seo";

/**
 * /{locale}/salud.md — the MÜUD Health page as plain Markdown, built from the
 * same messages as the HTML page so the two never drift. Agents and LLM
 * crawlers get the facts without layout, icons or client code; the HTML page
 * advertises this URL with <link rel="alternate" type="text/markdown">.
 */
export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const PATH = "salud";
const DEMO_URL = "https://calendar.app.google/eM6oThKNK9euEWmg7";
const CONTACT_EMAIL = "melania@muud.app";
const TRUST_CENTER_URL = "https://trust.inc/muud";
const HEALTH_LOGIN_URL = "https://health.muud.app/";

type Fact = { value: string; label: string };
type Labelled = { label: string; text: string };
type Titled = { title: string; text: string };
type Impact = { who: string; effect: string };
type Comparison = { aspect: string; today: string; with: string };
type Framework = { name: string; text: string };
type Faq = { question: string; answer: string };

/** Keeps table cells on one line and stops a stray pipe from splitting a cell. */
const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "health" });
  const tMeta = await getTranslations({ locale, namespace: "metadata.health" });

  const facts = t.raw("context.facts") as Fact[];
  const gaps = t.raw("gaps.items") as Titled[];
  const impacts = t.raw("cost.items") as Impact[];
  const flow = t.raw("flow.steps") as Titled[];
  const demoItems = t.raw("demo.items") as Titled[];
  const notItems = t.raw("difference.notItems") as string[];
  const comparison = t.raw("difference.rows") as Comparison[];
  const billing = t.raw("billing.items") as Titled[];
  const stats = t.raw("traction.stats") as Fact[];
  const countries = t.raw("traction.countries") as string[];
  const frameworks = t.raw("security.frameworks") as Framework[];
  const pilot = t.raw("pilot.steps") as Titled[];
  const includes = t.raw("cta.includes") as string[];
  const faq = t.raw("faq.items") as Faq[];
  const idealRows = t.raw("ideal.rows") as Labelled[];

  const url = localizedUrl(locale, PATH);
  const others = routing.locales
    .filter((l) => l !== locale)
    .map((l) => `[${l}](${localizedUrl(l, PATH)}.md)`)
    .join(" · ");

  const md = [
    `# ${tMeta("title")}`,
    "",
    `> ${tMeta("description")}`,
    "",
    `- Page: ${url}`,
    `- Other languages: ${others}`,
    `- Schedule a demo: ${DEMO_URL}`,
    `- Email: ${CONTACT_EMAIL}`,
    `- Contact form: ${url}#contacto`,
    `- Trust Center: ${TRUST_CENTER_URL}`,
    `- Clinician login: ${HEALTH_LOGIN_URL}`,
    "",
    `## ${t("context.title")} ${t("context.highlight")}`,
    "",
    ...facts.map((f) => `- **${f.value}** ${f.label}`),
    "",
    `_${t("context.source")}_`,
    "",
    `## ${t("gaps.title")} ${t("gaps.highlight")}`,
    "",
    ...gaps.map((g) => `- **${g.title}** ${g.text}`),
    "",
    `## ${t("cost.title")} ${t("cost.highlight")}`,
    "",
    ...impacts.map((i) => `- **${i.who}:** ${i.effect}`),
    `- **${t("cost.practice.who")}:** ${t("cost.practice.effect")}`,
    "",
    `## ${t("ideal.title")} ${t("ideal.highlight")}`,
    "",
    ...idealRows.map((r) => `- **${r.label}:** ${r.text}`),
    "",
    `## ${t("solution.title")}`,
    "",
    `**${t("solution.tagline")}** ${t("solution.description")} ${t("solution.note")}`,
    "",
    `## ${t("flow.title")} ${t("flow.highlight")}`,
    "",
    ...flow.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`),
    "",
    `## ${t("demo.title")} ${t("demo.highlight")}`,
    "",
    ...demoItems.map((d) => `- **${d.title}:** ${d.text}`),
    "",
    t("demo.note"),
    "",
    `## ${t("difference.title")} ${t("difference.highlight")}`,
    "",
    `${t("difference.notLabel")} ${notItems.join(", ")}. ${t("difference.decisions")}`,
    "",
    `| ${cell(t("difference.colAspect"))} | ${cell(t("difference.colToday"))} | ${cell(t("difference.colWith"))} |`,
    "| --- | --- | --- |",
    ...comparison.map((r) => `| ${cell(r.aspect)} | ${cell(r.today)} | ${cell(r.with)} |`),
    "",
    `## ${t("billing.title")} ${t("billing.highlight")}`,
    "",
    ...billing.map((b) => `- **${b.title}:** ${b.text}`),
    "",
    `_${t("billing.disclaimer")}_`,
    "",
    `## ${t("traction.title")} ${t("traction.highlight")}`,
    "",
    ...stats.map((s) => `- **${s.value}** ${s.label}`),
    "",
    `${t("traction.countriesLabel")}: ${countries.join(", ")}.`,
    "",
    `## ${t("security.title")} ${t("security.highlight")}`,
    "",
    t("security.subtitle"),
    "",
    ...frameworks.map((f) => `- **${f.name}** (${t("security.status")}): ${f.text}`),
    "",
    `${t("security.cta")}: ${TRUST_CENTER_URL}`,
    "",
    `## ${t("pilot.title")} ${t("pilot.highlight")}`,
    "",
    t("cta.subtitle"),
    "",
    ...pilot.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`),
    "",
    `${t("cta.includesLabel")}:`,
    "",
    ...includes.map((i) => `- ${i}`),
    "",
    `## ${t("faq.eyebrow")}`,
    "",
    ...faq.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    `## ${t("navLinks.contact")}`,
    "",
    `- ${t("hero.scheduleDemo")}: ${DEMO_URL}`,
    `- ${t("cta.contactLabel")} ${CONTACT_EMAIL}`,
    "",
  ].join("\n");

  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": locale,
      // The HTML page is the canonical; this is an alternate representation.
      Link: `<${url}>; rel="canonical"`,
    },
  });
}
