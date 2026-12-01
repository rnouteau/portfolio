import { expect, test } from '@playwright/test'

test('the root URL redirects to a language', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/(fr|en)$/)
})

test('a visitor can browse from home to a case study', async ({ page, isMobile }) => {
  await page.goto('/fr')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Robin Nouteau')

  if (isMobile) await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  await page
    .getByRole('navigation', { name: 'Navigation principale' })
    .getByRole('link', { name: 'Projets' })
    .first()
    .click()
  await expect(page).toHaveURL('/fr/projets')

  await page.getByRole('link', { name: 'SportAI', exact: true }).first().click()
  await expect(page).toHaveURL('/fr/projets/sportai')
  await expect(page.getByRole('heading', { level: 1, name: 'SportAI' })).toBeVisible()
  await expect(page).toHaveTitle(/SportAI/)
})

test('switching language keeps the current page', async ({ page }) => {
  await page.goto('/fr/experiences/spash-tennis')
  await page.getByRole('link', { name: 'Read in English' }).first().click()
  await expect(page).toHaveURL('/en/experience/spash-tennis')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByText('F1 player tracking')).toBeVisible()
})

test('deep links work after a reload', async ({ page }) => {
  await page.goto('/en/about')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1, name: 'About' })).toBeVisible()
})

test('the contact form validates before sending', async ({ page }) => {
  await page.goto('/fr/contact')
  await page.getByRole('button', { name: 'Envoyer' }).click()
  await expect(page.getByText('Ce champ est obligatoire.')).toHaveCount(3)
  await page.getByLabel('E-mail').fill('pas-un-email')
  await page.getByRole('button', { name: 'Envoyer' }).click()
  await expect(page.getByText('Adresse e-mail invalide.')).toBeVisible()
})

test('the CV can be downloaded', async ({ page }) => {
  await page.goto('/en/contact')
  const link = page.getByRole('link', { name: 'Download CV (PDF)' }).first()
  await expect(link).toHaveAttribute('href', '/cv/robin-nouteau-cv-en.pdf')
  const response = await page.request.get('/cv/robin-nouteau-cv-en.pdf')
  expect(response.ok()).toBe(true)
})
