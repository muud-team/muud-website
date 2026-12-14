import { getTranslations } from "next-intl/server";
import { localizedUrl } from "@/lib/seo";
import { DEMO_URL, MARKDOWN_PAGES, cell, doc, markdownResponse, text } from "@/lib/markdown";

/** /health.md — the MÜUD Health page (/en/salud) as plain English Markdown. */
export const dynamic = "force-static";

const CONTACT_EMAIL = "melania@muud.app";
const TRUST_CENTER_URL = "https://trust.inc/muud";
const LOGIN_URL = "https://health.muud.app/";

type Fact = { value: string; label: string };
type Labelled = { label: string; text: string };
type Titled = { title: string; text: string };
type Impact = { who: string; effect: string };
type Comparison = { aspect: string; today: string; with: string };
type Framework = { name: string; text: string };
type Faq = { question: string; answer: string };

export async function GET() {
  const t = await getTranslations({ locale: "en", namespace: "health" });
  const tMeta = await getTranslations({ locale: "en", namespace: "metadata.health" });

  const facts = t.raw("context.facts") as Fact[];
  const gaps = t.raw("gaps.items") as Titled[];
  const impacts = t.raw("cost.items") as Impact[];
  const idealRows = t.raw("ideal.rows") as Labelled[];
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

  const url = localizedUrl("en", MARKDOWN_PAGES.health.page);

  return markdownResponse(
    doc([
      `# ${tMeta("title")}`,
      "",
      `> ${tMeta("description")}`,
      "",
      `- Page: ${url}`,
      `- Schedule a demo: ${DEMO_URL}`,
      `- Email: ${CONTACT_EMAIL}`,
      `- Contact form: ${url}#contacto`,
      `- Trust Center: ${TRUST_CENTER_URL}`,
      `- Clinician login: ${LOGIN_URL}`,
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
      ...idealRows.map((r) => `- **${r.label}** ${r.text}`),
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
      ...faq.flatMap((f) => [`### ${f.question}`, "", text(f.answer), ""]),
      `## ${t("navLinks.contact")}`,
      "",
      `- ${t("hero.scheduleDemo")}: ${DEMO_URL}`,
      `- ${t("cta.contactLabel")} ${CONTACT_EMAIL}`,
    ]),
    url
  );
}
