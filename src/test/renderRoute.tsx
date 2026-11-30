import { render } from '@testing-library/react'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import i18n from '../i18n'
import { routes } from '../routes'

/** Renders the real app routes at a given URL, in memory. */
export async function renderRoute(url: string) {
  const lang = url.split('/')[1]
  if (lang === 'fr' || lang === 'en') await i18n.changeLanguage(lang)
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  const utils = render(
    <MotionConfig reducedMotion="always">
      <LazyMotion features={domAnimation} strict>
        <RouterProvider router={router} />
      </LazyMotion>
    </MotionConfig>,
  )
  return { router, ...utils }
}
