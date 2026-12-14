import { getTranslations } from "next-intl/server";
import { localizedUrl } from "@/lib/seo";
import { DEMO_URL, MARKDOWN_PAGES, PLAIN_TAGS, doc, markdownResponse, text } from "@/lib/markdown";

/** /school.md — the MUUD for Schools page (/en/colegios) as plain English Markdown. */
export const dynamic = "force-static";

const CONTACT_EMAIL = "hola@muud.app";
const LOGIN_URL = "https://school.muud.app/welcome";

type Item = { title: string; description: string };
type Stat = { value: string; label: string };
type Testimonial = { quote: string; name: string; role: string };

export async function GET() {
  const t = await getTranslations({ locale: "en", namespace: "schools" });
  const tMeta = await getTranslations({ locale: "en", namespace: "metadata.schools" });

  const problems = t.raw("problems.items") as Item[];
  const studentFeatures = t.raw("solution.students.features") as string[];
  const schoolFeatures = t.raw("solution.school.features") as string[];
  const roles = t.raw("roles.items") as Item[];
  const steps = t.raw("implementation.steps") as Item[];
  const stats = t.raw("stats.items") as Stat[];
  const testimonials = t.raw("testimonials.items") as Testimonial[];

  const url = localizedUrl("en", MARKDOWN_PAGES.school.page);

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
      `- School login: ${LOGIN_URL}`,
      "",
      `## ${t.markup("hero.title", PLAIN_TAGS)}`,
      "",
      t("hero.subtitle"),
      "",
      `## ${t("problems.title")}`,
      "",
      t("problems.subtitle"),
      "",
      ...problems.map((p) => `- **${p.title}:** ${p.description}`),
      "",
      `## ${t("solution.title")}`,
      "",
      t("solution.subtitle"),
      "",
      `### ${t("solution.students.eyebrow")}: ${t("solution.students.title")}`,
      "",
      t("solution.students.description"),
      "",
      ...studentFeatures.map((f) => `- ${f}`),
      "",
      `### ${t("solution.school.eyebrow")}: ${t("solution.school.title")}`,
      "",
      t("solution.school.description"),
      "",
      ...schoolFeatures.map((f) => `- ${f}`),
      "",
      `## ${t("roles.title")}`,
      "",
      t("roles.subtitle"),
      "",
      ...roles.map((r) => `- **${r.title}:** ${r.description}`),
      "",
      `## ${t("implementation.title")}`,
      "",
      ...steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.description}`),
      "",
      "## Impact",
      "",
      ...stats.map((s) => `- **${s.value}** ${s.label}`),
      "",
      `## ${t("testimonials.title")}`,
      "",
      ...testimonials.flatMap((q) => [`> ${text(q.quote)}`, `>`, `> — ${q.name}, ${q.role}`, ""]),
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
