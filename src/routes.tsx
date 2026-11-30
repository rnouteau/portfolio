import { lazy, type ReactNode } from 'react'
import type { RouteObject } from 'react-router'
import { LangLayout, RootRedirect } from './components/Layout'
import { LANGS, SECTIONS } from './lib/routes'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// The home page ships in the main bundle; the other pages load on demand.
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Experiences = lazy(() => import('./pages/Experiences'))
const ExperienceDetail = lazy(() => import('./pages/ExperienceDetail'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))

/** Registers a section under its URL segment in every language (/fr/projets and /en/projects). */
function localized(section: keyof typeof SECTIONS, element: ReactNode, detail?: ReactNode) {
  const segments = new Set(LANGS.map((lang) => SECTIONS[section][lang]))
  return [...segments].flatMap((segment): RouteObject[] => [
    { path: segment, element },
    ...(detail ? [{ path: `${segment}/:slug`, element: detail }] : []),
  ])
}

export const routes: RouteObject[] = [
  { path: '/', element: <RootRedirect /> },
  {
    path: '/:lang',
    element: <LangLayout />,
    children: [
      { index: true, element: <Home /> },
      ...localized('projects', <Projects />, <ProjectDetail />),
      ...localized('experiences', <Experiences />, <ExperienceDetail />),
      ...localized('about', <About />),
      ...localized('contact', <Contact />),
      { path: '*', element: <NotFound /> },
    ],
  },
]
