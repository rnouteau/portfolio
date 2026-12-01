import { m, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { SITE } from '../data/site'
import { asset } from '../lib/asset'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'
import { ButtonLink } from './ui/ButtonLink'
import { Container } from './ui/Section'

/** Top of the home page: name, role, short intro and photo on a slowly moving coloured glow. */
export function Hero() {
  const lang = useLang()
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: 'easeOut' as const },
        }

  return (
    <section className="relative overflow-hidden">
      {/* Coloured glows behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-[34rem] animate-drift rounded-full bg-sky/20 blur-3xl will-change-transform motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-64 size-[26rem] animate-drift-slow rounded-full bg-accent/15 blur-3xl will-change-transform motion-reduce:animate-none"
      />

      <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <m.p
            {...enter(0)}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line-strong bg-surface/70 px-4 py-1.5 text-sm font-medium text-ink-soft"
          >
            <span aria-hidden="true" className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            {t('common.available')}
          </m.p>
          <m.h1
            {...enter(0.08)}
            className="font-display text-7xl leading-[0.88] font-bold uppercase md:text-8xl xl:text-9xl"
          >
            {t('home.title')}
            <span className="mt-4 block text-gradient text-3xl leading-tight normal-case md:text-5xl">
              {t('home.role')}
            </span>
          </m.h1>
          <m.p {...enter(0.16)} className="max-w-xl text-lg leading-relaxed text-ink-soft">
            {t('home.intro')}
          </m.p>
          <m.div {...enter(0.24)} className="flex flex-wrap gap-3">
            <ButtonLink to={path(lang, 'projects')}>{t('common.seeProjects')}</ButtonLink>
            <ButtonLink to={asset(SITE.cv[lang])} variant="secondary" download>
              {t('common.downloadCv')}
            </ButtonLink>
          </m.div>
        </div>

        <m.div {...enter(0.2)} className="flex justify-center lg:justify-end">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-accent via-sky/60 to-sky opacity-80 blur-md"
            />
            <picture>
              <source srcSet={asset(SITE.photo.webp)} type="image/webp" />
              <img
                src={asset(SITE.photo.jpg)}
                alt={t('home.photoAlt')}
                width={264}
                height={396}
                className="relative w-56 rounded-[1.75rem] border-4 border-canvas object-cover md:w-64"
              />
            </picture>
          </div>
        </m.div>
      </Container>
    </section>
  )
}
