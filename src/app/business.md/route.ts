import { getTranslations } from "next-intl/server";
import { localizedUrl } from "@/lib/seo";
import { DEMO_URL, MARKDOWN_PAGES, PLAIN_TAGS, doc, markdownResponse, text } from "@/lib/markdown";

/** /business.md — the MUUD for Business page (/en/empresas) as plain English Markdown. */
export const dynamic = "force-static";

const CONTACT_EMAIL = "hola@muud.app";
const LOGIN_URL = "https://business.muud.app";

type Item = { title: string; description: string };
type Role = { tag: string; title: string; description: string };
type Stat = { value: string; label: string };
type Faq = { question: string; answer: string };

export async function GET() {
  const t = await getTranslations({ locale: "en", namespace: "business" });
  const tMeta = await getTranslations({ locale: "en", namespace: "metadata.business" });
  // Messages that carry rich-text tags (<highlight>, <strong>) keep only their words.
  const raw = (key: string) => text(t.markup(key, PLAIN_TAGS));

  const problems = t.raw("problems.items") as Item[];
  const memberFeatures = t.raw("solution.collaborators.features") as Item[];
  const leaderFeatures = t.raw("solution.leaders.features") as Item[];
  const roles = t.raw("roles.items") as Role[];
  const steps = t.raw("implementation.steps") as Item[];
  const stats = t.raw("stats.items") as Stat[];
  const faq = t.raw("faq.items") as Faq[];

  const url = localizedUrl("en", MARKDOWN_PAGES.business.page);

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
      `- Business login: ${LOGIN_URL}`,
      "",
      `## ${raw("hero.title")}`,
      "",
      raw("hero.subtitle"),
      "",
      `## ${t("problems.title")}`,
      "",
      t("problems.subtitle"),
      "",
      ...problems.map((p) => `- **${p.title}:** ${p.description}`),
      "",
      `## ${t("solution.collaborators.eyebrow")}: ${t("solution.collaborators.title")}`,
      "",
      raw("solution.collaborators.description"),
      "",
      ...memberFeatures.map((f) => `- **${f.title}** ${f.description}`),
      "",
      `## ${t("solution.leaders.eyebrow")}: ${t("solution.leaders.title")}`,
      "",
      raw("solution.leaders.description"),
      "",
      ...leaderFeatures.map((f) => `- **${f.title}** ${f.description}`),
      "",
      `## ${t("roles.title")}`,
      "",
      t("roles.subtitle"),
      "",
      ...roles.map((r) => `- **${r.tag}: ${r.title}.** ${r.description}`),
      "",
      `## ${t("implementation.title")}`,
      "",
      t("implementation.subtitle"),
      "",
      ...steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.description}`),
      "",
      `## ${t("stats.title")}`,
      "",
      ...stats.map((s) => `- **${s.value}** ${s.label}`),
      "",
      `_${t("stats.disclaimer")}_`,
      "",
      `## ${t("faq.eyebrow")}`,
      "",
      ...faq.flatMap((f) => [`### ${f.question}`, "", text(f.answer), ""]),
      `## ${t("cta.title")}`,
      "",
      t("cta.subtitle"),
      "",
      `- ${t("hero.scheduleDemo")}: ${DEMO_URL}`,
      `- Email: ${CONTACT_EMAIL}`,
    ]),
    url
  );
}
