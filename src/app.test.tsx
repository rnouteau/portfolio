import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderRoute } from './test/renderRoute'

afterEach(() => vi.unstubAllGlobals())

describe('routing', () => {
  it('renders the French home page', async () => {
    await renderRoute('/fr')
    expect(
      await screen.findByRole('heading', { level: 1, name: /Robin Nouteau/ }),
    ).toBeInTheDocument()
    expect(screen.getByText('Ingénieur spécialisé en IA et Data')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Portrait de Robin Nouteau' })).toBeInTheDocument()
  })

  it('renders the English home page', async () => {
    await renderRoute('/en')
    expect(await screen.findByText('AI & Data Engineer')).toBeInTheDocument()
  })

  it('redirects an unknown language to a valid one', async () => {
    const { router } = await renderRoute('/de/projets')
    await waitFor(() => expect(router.state.location.pathname).toMatch(/^\/(fr|en)$/))
  })

  it('shows a project case study', async () => {
    await renderRoute('/fr/projets/sportai')
    expect(await screen.findByRole('heading', { level: 1, name: 'SportAI' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Architecture' })).toBeInTheDocument()
    expect(screen.getByText('Le problème')).toBeInTheDocument()
  })

  it('shows the new RecoPlant case study', async () => {
    await renderRoute('/en/projects/recoplant')
    expect(await screen.findByRole('heading', { level: 1, name: 'RecoPlant' })).toBeInTheDocument()
    expect(screen.getByText('species recognised')).toBeInTheDocument()
  })

  it('shows an experience case study under /experience in English', async () => {
    await renderRoute('/en/experience/spash-tennis')
    expect(await screen.findByRole('heading', { level: 1, name: 'SPASH' })).toBeInTheDocument()
    expect(screen.getByText('F1 player tracking')).toBeInTheDocument()
  })

  it('shows a 404 for an unknown project', async () => {
    await renderRoute('/fr/projets/inconnu')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Hors du court' }),
    ).toBeInTheDocument()
  })
})

describe('language switcher', () => {
  it('keeps the same page when switching language', async () => {
    const { router } = await renderRoute('/fr/projets/sportai')
    await screen.findByRole('heading', { level: 1, name: 'SportAI' })
    const [switcher] = screen.getAllByRole('link', { name: 'Read in English' })
    await userEvent.click(switcher!)
    await waitFor(() => expect(router.state.location.pathname).toBe('/en/projects/sportai'))
    expect(await screen.findByRole('link', { name: 'Code on GitHub' })).toBeInTheDocument()
    expect(localStorage.getItem('lang')).toBe('en')
  })
})

describe('contact form', () => {
  it('shows errors and does not send an invalid form', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    await renderRoute('/fr/contact')
    await userEvent.click(await screen.findByRole('button', { name: 'Envoyer' }))
    expect(screen.getAllByText('Ce champ est obligatoire.')).toHaveLength(3)
    expect(screen.getByLabelText('Nom')).toHaveFocus()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('sends a valid form to Netlify and confirms', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    await renderRoute('/en/contact')
    await userEvent.type(await screen.findByLabelText('Name'), 'Ada')
    await userEvent.type(screen.getByLabelText('Email'), 'ada@example.com')
    await userEvent.type(screen.getByLabelText('Message'), 'Hello, let us talk about vision.')
    await userEvent.click(screen.getByRole('button', { name: 'Send' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Thanks, your message is on its way.',
    )
    const [url, options] = fetchMock.mock.calls[0]!
    expect(url).toBe('/')
    expect(String(options.body)).toContain('form-name=contact')
    expect(String(options.body)).toContain('email=ada%40example.com')
  })

  it('tells the visitor when sending fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    await renderRoute('/fr/contact')
    await userEvent.type(await screen.findByLabelText('Nom'), 'Ada')
    await userEvent.type(screen.getByLabelText('E-mail'), 'ada@example.com')
    await userEvent.type(screen.getByLabelText('Message'), 'Un message assez long.')
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("L'envoi a échoué.")
  })
})
