import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { CaseStudy } from '../data/types'
import { TONE, type Tone } from '../lib/tone'
import { useLang } from '../lib/useLang'
import { CourtVisual } from './CourtVisual'
import { PipelineDiagram } from './PipelineDiagram'
import { Reveal } from './Reveal'
import { Kicker } from './ui/Headings'
import { Container } from './ui/Section'
import { TagList } from './ui/Tag'

interface Props {
  kicker: ReactNode
  title: string
  summary: string
  stack: string[]
  study: CaseStudy
  backTo: string
  backLabel: string
  tone: Tone
}

function Block({
  title,
  children,
  tone,
  wide = false,
}: {
  title: string
  children: ReactNode
  tone: Tone
  /** Title above the content instead of beside it, for content that needs the full width. */
  wide?: boolean
}) {
  return (
    <Reveal>
      <section
        className={`grid gap-5 border-t border-line py-12 ${wide ? '' : 'md:grid-cols-[200px_1fr] md:gap-12'}`}
      >
        <h2 className={`text-sm font-bold tracking-wide uppercase ${TONE[tone].text}`}>{title}</h2>
        <div className="min-w-0">{children}</div>
      </section>
    </Reveal>
  )
}

function Bullets({ items, tone }: { items: string[]; tone: Tone }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
          <span
            aria-hidden="true"
            className={`mt-2.5 size-1.5 shrink-0 rounded-full ${TONE[tone].bg}`}
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Shared layout of every project / experience detail page. */
export function CaseStudyView({
  kicker,
  title,
  summary,
  stack,
  study,
  backTo,
  backLabel,
  tone,
}: Props) {
  const lang = useLang()
  const { t } = useTranslation()
  const c = TONE[tone]
  const highlights = [
    { label: t('detail.problem'), text: study.highlights.problem[lang] },
    { label: t('detail.did'), text: study.highlights.did[lang] },
    { label: t('detail.result'), text: study.highlights.result[lang] },
  ]

  return (
    <article className="pb-16">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-40 -left-20 size-[36rem] rounded-full blur-3xl ${tone === 'project' ? 'bg-accent/12' : 'bg-sky/12'}`}
        />
        <Container
          className={`relative grid items-center gap-10 pt-10 pb-12 md:pt-12 ${study.heroVisual ? 'lg:grid-cols-[1.3fr_1fr]' : ''}`}
        >
          <div className="flex flex-col gap-5">
            <Link
              to={backTo}
              className="group inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
            >
              <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
                ←
              </span>{' '}
              {backLabel}
            </Link>
            <Kicker tone={tone}>{kicker}</Kicker>
            <h1 className="font-display text-6xl leading-[0.9] font-bold uppercase md:text-8xl">
              {title}
            </h1>
            <p className="max-w-3xl text-xl leading-relaxed text-ink-soft">{summary}</p>
            <TagList items={stack} label={t('common.stack')} tone={tone} />
          </div>
          {study.heroVisual === 'court' && (
            <div className="flex justify-center lg:justify-end">
              <CourtVisual />
            </div>
          )}
        </Container>
      </header>

      <Container>
        {/* Three-point summary */}
        <Reveal>
          <dl className="grid gap-4 py-12 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className={`flex flex-col gap-2 rounded-2xl border border-line p-6 ${c.tint}`}
              >
                <dt className={`text-sm font-bold tracking-wide uppercase ${c.text}`}>
                  {item.label}
                </dt>
                <dd className="text-lg leading-snug text-ink">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Block title={t('detail.context')} tone={tone}>
          <p className="max-w-3xl text-lg leading-relaxed text-ink">{study.context[lang]}</p>
        </Block>

        <Block title={t('detail.architecture')} tone={tone} wide>
          <PipelineDiagram steps={study.architecture} tone={tone} />
        </Block>

        <Block title={t('detail.whatIDid')} tone={tone}>
          <Bullets items={study.whatIDid[lang]} tone={tone} />
        </Block>

        {study.results && (
          <Block title={t('detail.results')} tone={tone}>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {study.results.map((metric) => (
                <div
                  key={metric.label.fr}
                  className="flex flex-col-reverse gap-2 rounded-2xl border border-line bg-surface p-6"
                >
                  <dt className="text-sm text-ink-muted">{metric.label[lang]}</dt>
                  <dd
                    className={`font-display text-4xl leading-none font-bold whitespace-nowrap sm:text-5xl ${c.text}`}
                  >
                    {metric.value[lang]}
                  </dd>
                </div>
              ))}
            </dl>
          </Block>
        )}

        {study.sections?.map((section) => (
          <Block key={section.title.fr} title={section.title[lang]} tone={tone}>
            <Bullets items={section.items[lang]} tone={tone} />
          </Block>
        ))}

        {study.links && study.links.length > 0 && (
          <Block title={t('common.links')} tone={tone}>
            <ul className="flex flex-wrap gap-3">
              {study.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-semibold text-on-accent transition hover:-translate-y-0.5 ${c.bg}`}
                  >
                    {link.label[lang]}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </Container>
    </article>
  )
}
