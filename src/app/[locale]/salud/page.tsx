import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import NewTabHint from "@/components/NewTabHint";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { alternatesFor, buildOpenGraph, localizedUrl } from "@/lib/seo";
import { markdownUrl } from "@/lib/markdown";
import { breadcrumbSchema, faqSchema, graph, howToSchema, serviceSchema, webPageSchema } from "@/lib/structured-data";

/**
 * MÜUD Health: the web version of the consultative sales deck for U.S.
 * behavioral health providers. Copy lives in messages/*.json under `health`;
 * illustrations and icons were exported from the deck into /public/salud.
 */
const PATH = "salud";
const DEMO_URL = "https://calendar.app.google/eM6oThKNK9euEWmg7";
const CONTACT_EMAIL = "melania@muud.app";
const TRUST_CENTER_URL = "https://trust.inc/muud";

type Fact = { value: string; label: string };
type Labelled = { label: string; text: string };
type Titled = { title: string; text: string };
type Impact = { who: string; effect: string };
type Comparison = { aspect: string; today: string; with: string };
type Framework = { name: string; text: string };
type Faq = { question: string; answer: string };

const QUESTION_ICONS = ["search", "calendar-check", "target", "trend"];
const GAP_ICONS = ["eye-off", "alarm", "people", "docs"];
const IMPACT_ICONS = ["calendar-x", "refresh", "forecast"];
const VERB_ICONS = ["forecast", "search", "compass", "handshake", "bars"];
const IDEAL_ICONS = ["alarm", "smile", "lightning"];
const FLOW_IMAGES = ["adolescent", "patterns", "alerts", "session", "follow-up"];
const DEMO_ICONS = ["notebook", "board", "bell", "trend"];
const BILLING_ICONS = ["doc-check", "coins", "bars"];
const STAT_ICONS = ["people", "globe", "doc-check", "warning"];
const PILOT_IMAGES = [
  { src: "/salud/step-pilot.webp", width: 640, height: 590 },
  { src: "/salud/step-measure.webp", width: 640, height: 607 },
  { src: "/salud/step-scale.webp", width: 640, height: 574 },
];
const INCLUDE_ICONS = ["board", "bell", "rocket", "people", "handshake"];
const FRAMEWORK_ICONS = ["shield", "doc-check", "globe"];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.health" });

  return {
    title: t("title"),
    description: t("description"),
    openGraph: buildOpenGraph({
      locale,
      title: t("ogTitle"),
      description: t("ogDescription"),
      path: PATH,
    }),
    alternates: {
      // The page is aimed at U.S. clinics, so English is the fallback language.
      ...alternatesFor(locale, PATH, "en"),
      // English plain-Markdown twin of this page, for agents and LLM crawlers.
      types: { "text/markdown": markdownUrl("health") },
    },
  };
}

/** One of the deck's 3D icons on a white tile. Always decorative: the text next to it carries the meaning. */
function Icon({ name, size = 44 }: { name: string; size?: number }) {
  return (
    <span className="hth-ico" aria-hidden="true" style={{ width: size, height: size }}>
      <Image src={`/salud/icons/${name}.webp`} alt="" width={size} height={size} />
    </span>
  );
}

/** Deck-style section heading: the second line sits on a highlighter pill. */
function Heading({ title, highlight, tone }: { title: string; highlight: string; tone?: "coral" }) {
  return (
    <h2 className="hth-title">
      {title}{" "}
      <br />
      <span className={tone ? `hth-mark ${tone}` : "hth-mark"}>{highlight}</span>
    </h2>
  );
}

export default async function SaludPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "health" });
  const tMeta = await getTranslations({ locale, namespace: "metadata.health" });
  const tSchema = await getTranslations({ locale, namespace: "metadata.schema" });

  const NAV_LINKS = [
    { href: "#desafio", label: t("navLinks.challenge") },
    { href: "#como-funciona", label: t("navLinks.howItWorks") },
    { href: "#piloto", label: t("navLinks.pilot") },
    { href: "#contacto", label: t("navLinks.contact") },
  ];

  const facts = t.raw("context.facts") as Fact[];
  const questions = t.raw("today.questions") as Labelled[];
  const gaps = t.raw("gaps.items") as Titled[];
  const impacts = t.raw("cost.items") as Impact[];
  const verbs = t.raw("ideal.verbs") as string[];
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
  const faqItems = t.raw("faq.items") as Faq[];
  const MOBILE_LINKS = [...NAV_LINKS.slice(0, 3), { href: "#faq", label: t("navLinks.faq") }, NAV_LINKS[3]];

  const breadcrumb = breadcrumbSchema(locale, tSchema("breadcrumbHome"), [
    { name: tSchema("health.name"), path: PATH },
  ]);

  const service = serviceSchema({
    locale,
    path: PATH,
    name: tSchema("health.name"),
    serviceType: tSchema("health.serviceType"),
    description: tSchema("health.description"),
    audienceType: tSchema("health.audience"),
    areaServed: [{ "@type": "Country", name: "United States" }],
    offer: {
      name: tSchema("health.offerName"),
      description: tSchema("health.offerDescription"),
      url: `${localizedUrl(locale, PATH)}#piloto`,
    },
  });

  const jsonLd = graph(
    webPageSchema({
      locale,
      path: PATH,
      name: tMeta("title"),
      description: tMeta("description"),
      breadcrumbId: breadcrumb["@id"],
      mainEntityId: service["@id"],
    }),
    breadcrumb,
    service,
    howToSchema(locale, PATH, tSchema("health.howToName"), flow),
    faqSchema(locale, PATH, faqItems)
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <Nav activePage="salud" sectionLinks={NAV_LINKS} mobileLinks={MOBILE_LINKS} />

      <main id="top" tabIndex={-1} className="hth">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="eyebrow reveal">{t("hero.eyebrow")}</span>
              <h1 className="reveal" data-d="1">
                {t("hero.title")} <span className="hl">{t("hero.highlight")}</span>
              </h1>
              <p className="hero-lede reveal" data-d="2">{t("hero.subtitle")}</p>
              <div className="hero-cta reveal" data-d="3">
                <a href={DEMO_URL} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  {t("hero.scheduleDemo")}
                  <NewTabHint />
                </a>
                <a href="#como-funciona" className="btn btn-ghost">{t("hero.seeHowItWorks")}</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-blob" />
              <Image
                className="hth-hero-img"
                src="/salud/hero.webp"
                alt={t("hero.imageAlt")}
                width={1040}
                height={1046}
                sizes="(max-width: 860px) 86vw, 520px"
                preload
              />
            </div>
          </div>
        </section>

        {/* 1 HOUR VS 167 */}
        <section id="desafio" className="sec sec-paper">
          <div className="wrap">
            <div className="sec-head reveal">
              <Heading title={t("context.title")} highlight={t("context.highlight")} />
            </div>
            <div className="hth-week">
              <figure className="hth-week-figure reveal">
                <Image
                  src="/salud/week.webp"
                  alt={t("context.imageAlt")}
                  width={1400}
                  height={600}
                  sizes="(max-width: 860px) 92vw, 700px"
                />
                <figcaption className="hth-banner">{t("context.banner")}</figcaption>
              </figure>
              <ul className="hth-facts">
                {facts.map((f, i) => (
                  <li key={f.value} className={`hth-fact tone-${i} reveal`} data-d={String(i + 1)}>
                    <strong>{f.value}</strong>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="hth-source">{t("context.source")}</p>
          </div>
        </section>

        {/* HOW IT WORKS TODAY */}
        <section className="sec sec-cream">
          <div className="wrap split">
            <div className="split-copy reveal">
              <Heading title={t("today.title")} highlight={t("today.highlight")} />
              <div className="hth-panel">
                <p className="hth-panel-label">{t("today.questionsLabel")}</p>
                <ul className="hth-list">
                  {questions.map((q, i) => (
                    <li key={q.label}>
                      <Icon name={QUESTION_ICONS[i]} />
                      <span><strong>{q.label}:</strong> {q.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hth-callout">
                <Icon name="chat" size={52} />
                <p>
                  <span className="hth-callout-kicker">{t("today.listenLabel")}</span>
                  {t("today.listenText")}
                </p>
              </div>
            </div>
            <div className="split-media reveal" data-d="1">
              <Image
                className="hth-scene"
                src="/salud/clinic-team.webp"
                alt={t("today.imageAlt")}
                width={1000}
                height={747}
                sizes="(max-width: 860px) 92vw, 570px"
              />
            </div>
          </div>
        </section>

        {/* WHERE VISIBILITY IS LOST */}
        <section className="sec sec-paper">
          <div className="wrap">
            <div className="sec-head reveal">
              <Heading title={t("gaps.title")} highlight={t("gaps.highlight")} tone="coral" />
            </div>
            <div className="hth-gaps">
              <ul className="hth-gap-grid">
                {gaps.map((g, i) => (
                  <li key={g.title} className="hth-card reveal" data-d={String(i + 1)}>
                    <Icon name={GAP_ICONS[i]} />
                    <h3>{g.title}</h3>
                    <p>{g.text}</p>
                  </li>
                ))}
              </ul>
              <div className="hth-prompt reveal" data-d="2">
                <h3>{t("gaps.promptTitle")}</h3>
                <p>{t("gaps.promptText")}</p>
                <a href="#contacto" className="btn btn-primary">{t("gaps.promptCta")}</a>
                <Image
                  className="hth-prompt-muudy"
                  src="/salud/muudy-thinking.webp"
                  alt=""
                  width={449}
                  height={561}
                  sizes="160px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* COST OF SEEING IT LATE */}
        <section className="sec sec-cream">
          <div className="wrap split">
            <div className="split-copy reveal">
              <Heading title={t("cost.title")} highlight={t("cost.highlight")} />
              <ul className="hth-impact">
                {impacts.map((item, i) => (
                  <li key={item.who}>
                    <Icon name={IMPACT_ICONS[i]} size={40} />
                    <span className="who">{item.who}<span className="sr-only">: </span></span>
                    <span className="effect">{item.effect}</span>
                  </li>
                ))}
              </ul>
              <p className="hth-practice">
                <strong>{t("cost.practice.who")}:</strong> {t("cost.practice.effect")}
              </p>
              <p className="hth-question">{t("cost.question")}</p>
            </div>
            <div className="split-media reveal" data-d="1">
              <Image
                className="hth-scene"
                src="/salud/seen-late.webp"
                alt={t("cost.imageAlt")}
                width={1000}
                height={888}
                sizes="(max-width: 860px) 92vw, 570px"
              />
            </div>
          </div>
        </section>

        {/* IDEAL */}
        <section className="sec sec-paper">
          <div className="wrap split">
            <div className="split-copy reveal">
              <Heading title={t("ideal.title")} highlight={t("ideal.highlight")} />
              <ul className="hth-verbs">
                {verbs.map((verb, i) => (
                  <li key={verb}>
                    <Icon name={VERB_ICONS[i]} size={40} />
                    {verb}
                  </li>
                ))}
              </ul>
              <ul className="hth-list hth-rows">
                {idealRows.map((row, i) => (
                  <li key={row.label} className={`tone-${i}`}>
                    <Icon name={IDEAL_ICONS[i]} />
                    <span>
                      <strong>{row.label}</strong>
                      <span>{row.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="split-media reveal" data-d="1">
              <Image
                className="hth-scene"
                src="/salud/between-sessions.webp"
                alt={t("ideal.imageAlt")}
                width={1000}
                height={747}
                sizes="(max-width: 860px) 92vw, 570px"
              />
            </div>
          </div>
        </section>

        {/* WHAT WE BUILT */}
        <section id="solucion" className="sec sec-ink">
          <div className="wrap hth-solution">
            <div className="reveal">
              <h2 className="hth-title">{t("solution.title")}</h2>
              <p className="hth-tagline">{t("solution.tagline")}</p>
              <p className="hth-solution-lede">{t("solution.description")}</p>
              <p className="hth-note">{t("solution.note")}</p>
            </div>
            <div className="hth-solution-visual reveal" data-d="1">
              <div className="split-ring" />
              <Image src="/salud/muudy-heart.webp" alt="" width={600} height={548} sizes="(max-width: 860px) 60vw, 340px" />
            </div>
          </div>
        </section>

        {/* FROM SIGNAL TO ACTION */}
        <section id="como-funciona" className="sec sec-cream">
          <div className="wrap">
            <div className="sec-head center reveal">
              <Heading title={t("flow.title")} highlight={t("flow.highlight")} />
            </div>
            <ol className="hth-flow">
              {flow.map((step, i) => (
                <li key={step.title} className="reveal" data-d={String((i % 4) + 1)}>
                  <Image
                    className="hth-flow-img"
                    src={`/salud/flow-${FLOW_IMAGES[i]}.webp`}
                    alt=""
                    width={428}
                    height={428}
                    sizes="(max-width: 600px) 96px, 200px"
                  />
                  <span className="hth-flow-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* DEMO */}
        <section className="sec sec-paper">
          <div className="wrap split">
            <div className="split-copy reveal">
              <Heading title={t("demo.title")} highlight={t("demo.highlight")} />
              <div className="hth-panel">
                <h3 className="hth-pill-label">{t("demo.label")}</h3>
                <ol className="hth-list">
                  {demoItems.map((item, i) => (
                    <li key={item.title}>
                      <Icon name={DEMO_ICONS[i]} />
                      <span><strong>{item.title}:</strong> {item.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="hth-demo-note">{t("demo.note")}</p>
              <div className="hth-actions">
                <a href={DEMO_URL} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  {t("demo.cta")}
                  <NewTabHint />
                </a>
              </div>
            </div>
            <div className="split-media reveal" data-d="1">
              <div className="split-ring" />
              <Image
                className="hth-muudy"
                src="/salud/muudy-tablet.webp"
                alt=""
                width={566}
                height={695}
                sizes="(max-width: 860px) 60vw, 320px"
              />
            </div>
          </div>
        </section>

        {/* NOT ANOTHER APP */}
        <section className="sec sec-cream">
          <div className="wrap">
            <div className="sec-head reveal">
              <Heading title={t("difference.title")} highlight={t("difference.highlight")} tone="coral" />
            </div>
            <div className="hth-diff">
              <div className="hth-not reveal">
                <h3>{t("difference.notLabel")}</h3>
                <ul>
                  {notItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="hth-decisions">{t("difference.decisions")}</p>
                <Image
                  className="hth-not-muudy"
                  src="/salud/muudy-calm.webp"
                  alt=""
                  width={542}
                  height={465}
                  sizes="150px"
                />
              </div>
              <div className="hth-table-card reveal" data-d="1">
                <table className="hth-table">
                  <caption className="sr-only">{t("difference.tableCaption")}</caption>
                  <thead>
                    <tr>
                      <th scope="col"><span className="sr-only">{t("difference.colAspect")}</span></th>
                      <th scope="col">{t("difference.colToday")}</th>
                      <th scope="col" className="is-muud">{t("difference.colWith")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row) => (
                      <tr key={row.aspect}>
                        <th scope="row">{row.aspect}</th>
                        <td>{row.today}</td>
                        <td className="is-muud">{row.with}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* BILLING */}
        <section className="sec sec-paper">
          <div className="wrap split">
            <div className="split-copy reveal">
              <Heading title={t("billing.title")} highlight={t("billing.highlight")} />
              <ul className="hth-bill">
                {billing.map((item, i) => (
                  <li key={item.title}>
                    <Icon name={BILLING_ICONS[i]} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="hth-fine">{t("billing.disclaimer")}</p>
            </div>
            <div className="split-media reveal" data-d="1">
              <Image
                className="hth-scene"
                src="/salud/billing.webp"
                alt={t("billing.imageAlt")}
                width={1000}
                height={747}
                sizes="(max-width: 860px) 92vw, 570px"
              />
            </div>
          </div>
        </section>

        {/* TRACTION */}
        <section className="sec sec-ink">
          <div className="wrap">
            <div className="sec-head reveal">
              <Heading title={t("traction.title")} highlight={t("traction.highlight")} />
            </div>
            <ul className="stat-grid hth-stats">
              {stats.map((s, i) => (
                <li key={s.label} className="stat reveal" data-d={String(i + 1)}>
                  <Icon name={STAT_ICONS[i]} />
                  <div className="big">{s.value}</div>
                  <div className="lab">{s.label}</div>
                </li>
              ))}
            </ul>
            <p className="hth-compliance reveal">
              <Icon name="shield" />
              <span>
                <strong>{t("traction.compliance")}</strong> {t("traction.adapted")}
              </span>
            </p>
            <ul className="hth-countries reveal" aria-label={t("traction.countriesLabel")}>
              {countries.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECURITY & COMPLIANCE */}
        <section id="seguridad" className="sec sec-paper">
          <div className="wrap">
            <div className="sec-head reveal">
              <Heading title={t("security.title")} highlight={t("security.highlight")} />
              <p>{t("security.subtitle")}</p>
            </div>
            <ul className="hth-frameworks" aria-label={t("security.frameworksLabel")}>
              {frameworks.map((fw, i) => (
                <li key={fw.name} className="hth-fw reveal" data-d={String(i + 1)}>
                  <div className="hth-fw-top">
                    <Icon name={FRAMEWORK_ICONS[i]} />
                    <span className="hth-fw-status">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {t("security.status")}
                    </span>
                  </div>
                  <h3>{fw.name}</h3>
                  <p>{fw.text}</p>
                </li>
              ))}
            </ul>
            <div className="hth-trust reveal">
              <a href={TRUST_CENTER_URL} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                {t("security.cta")}
                <NewTabHint />
              </a>
              <p>{t("security.ctaNote")}</p>
            </div>
          </div>
        </section>

        {/* PILOT PATH */}
        <section id="piloto" className="sec sec-cream">
          <div className="wrap">
            <div className="sec-head center reveal">
              <Heading title={t("pilot.title")} highlight={t("pilot.highlight")} tone="coral" />
            </div>
            <ol className="hth-path">
              {pilot.map((step, i) => (
                <li key={step.title} className="reveal" data-d={String(i + 1)}>
                  <Image
                    src={PILOT_IMAGES[i].src}
                    alt=""
                    width={PILOT_IMAGES[i].width}
                    height={PILOT_IMAGES[i].height}
                    sizes="(max-width: 700px) 86vw, 360px"
                  />
                  <h3 className={`hth-path-tag tone-${i}`}>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ: visible Q&A that mirrors the FAQPage schema, for answer engines */}
        <section id="faq" className="sec sec-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow center">{t("faq.eyebrow")}</span>
              <h2>{t("faq.title")}</h2>
            </div>
            <div className="faq">
              {faqItems.map((item) => (
                <details key={item.question} className="reveal">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA + FORM */}
        <section id="contacto" className="sec sec-cream cta">
          <div className="wrap">
            <div className="cta-card reveal">
              <div className="cta-blob" />
              <div className="cta-copy">
                <span className="eyebrow" style={{ color: "var(--coral)" }}>{t("hero.eyebrow")}</span>
                <Heading title={t("cta.title")} highlight={t("cta.highlight")} tone="coral" />
                <p className="lede">{t("cta.subtitle")}</p>
                <h3 className="hth-includes-label">{t("cta.includesLabel")}</h3>
                <ul className="hth-includes">
                  {includes.map((item, i) => (
                    <li key={item}>
                      <Icon name={INCLUDE_ICONS[i]} size={34} />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="hth-contact">
                  {t("cta.contactLabel")} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </p>
              </div>
              <ContactForm variant="health" />
            </div>
          </div>
        </section>
      </main>

      <Footer variant="salud" />
    </>
  );
}
