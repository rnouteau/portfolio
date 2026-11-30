import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { CaseStudy } from '../data/types'
import { useLang } from '../lib/useLang'
import { PipelineDiagram } from './PipelineDiagram'
import { Reveal } from './Reveal'
import { Eyebrow } from './ui/Headings'
import { Placeholder } from './ui/Placeholder'
import { TagList } from './ui/Tag'

interface Props {
  eyebrow: ReactNode
  title: string
  summary: string
  stack: string[]
  study: CaseStudy
  backTo: string
  backLabel: string
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-6 border-t border-line py-12 md:grid-cols-[220px_1fr] md:gap-12">
        <h2 className="font-mono text-[13px] text-accent">{title}</h2>
        <div className="min-w-0">{children}</div>
      </section>
    </Reveal>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Shared layout of every project / experience detail page. */
export function CaseStudyView({ eyebrow, title, summary, stack, study, backTo, backLabel }: Props) {
  const lang = useLang()
  const { t } = useTranslation()

  return (
    <article className="pb-16">
      <header className="flex flex-col gap-6 pt-12 pb-12 md:pt-16">
        <Link
          to={backTo}
          className="inline-flex min-h-11 w-fit items-center font-mono text-[13px] text-ink-muted hover:text-accent"
        >
          ← {backLabel}
        </Link>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display text-6xl leading-[0.9] font-bold uppercase md:text-8xl">
          {title}
        </h1>
        <p className="max-w-3xl text-xl leading-relaxed text-ink-soft">{summary}</p>
        <TagList items={stack} label={t('common.stack')} />
      </header>

      {study.mediaPlaceholder && (
        <Reveal>
          <Placeholder
            label={study.mediaPlaceholder[lang]}
            className="mb-12 min-h-80 md:min-h-[420px]"
          />
        </Reveal>
      )}

      <Block title={t('detail.context')}>
        <p className="max-w-3xl text-lg leading-relaxed text-ink">{study.context[lang]}</p>
      </Block>

      <Block title={t('detail.whatIDid')}>
        <Bullets items={study.whatIDid[lang]} />
      </Block>

      <Block title={t('detail.architecture')}>
        <PipelineDiagram steps={study.architecture} />
      </Block>

      {study.results && (
        <Block title={t('detail.results')}>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {study.results.map((metric) => (
              <div key={metric.label.fr} className="flex flex-col-reverse gap-1 bg-surface p-6">
                <dt className="text-sm text-ink-muted">{metric.label[lang]}</dt>
                <dd className="font-display text-4xl leading-none font-bold whitespace-nowrap text-accent sm:text-5xl">
                  {metric.value[lang]}
                </dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      {study.sections?.map((section) => (
        <Block key={section.title.fr} title={section.title[lang]}>
          <Bullets items={section.items[lang]} />
        </Block>
      ))}

      {study.links && study.links.length > 0 && (
        <Block title={t('common.links')}>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {study.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center font-mono text-[15px] text-ink hover:text-accent"
                >
                  {link.label[lang]} ↗
                </a>
              </li>
            ))}
          </ul>
        </Block>
      )}
    </article>
  )
}
