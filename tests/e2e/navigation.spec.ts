import { expect, test } from '@playwright/test'

test('home loads with the three product pillars', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: /construire une mémoire maîtrisée/i }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Apprendre', exact: true }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Construire', exact: true }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Mémoriser', exact: true }),
  ).toBeVisible()
})

test('unknown paths render an application 404', async ({ page }) => {
  await page.goto('/route-inconnue')
  await expect(
    page.getByRole('heading', { name: /cette page n'existe pas/i }),
  ).toBeVisible()
})
