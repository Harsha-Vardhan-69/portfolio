import { expect, test } from '@playwright/test'

test.describe('site route matrix', () => {
  for (const route of ['/', '/about', '/projects', '/services', '/resume', '/contact']) {
    test(`${route} exposes the main landmark`, async ({ page }) => {
      await page.goto(route)

      await expect(page.locator('main#main-content')).toBeVisible()
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
    })
  }
})

test('mobile navigation opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const menuButton = page.getByRole('button', { name: 'Toggle mobile navigation menu' })
  await menuButton.click()
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true')

  await menuButton.click()
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden()
})

test('contact form focuses the first invalid field and announces the error', async ({ page }) => {
  await page.goto('/contact')

  await page.getByRole('button', { name: /send message/i }).click()

  await expect(page.locator('input[name="name"]')).toBeFocused()
  await expect(page.getByText('Please check the form for errors.')).toBeVisible()
})

test('contact form shows the success dialog for an accepted submission', async ({ page }) => {
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ status: 'ok' }),
    })
  })
  await page.goto('/contact')

  await page.locator('input[name="name"]').fill('Harsha Vardhan')
  await page.locator('input[name="email"]').fill('harsha@example.com')
  await page.locator('input[name="subject"]').fill('A testing project')
  await page.locator('textarea[name="message"]').fill('I would like to discuss a testing project.')
  await page.getByRole('button', { name: /send message/i }).click()

  const dialog = page.getByRole('dialog', { name: /thank you for reaching out/i })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('unknown routes offer recovery navigation', async ({ page }) => {
  await page.goto('/not-a-real-route')

  await expect(page.getByText('Route failed verification')).toBeVisible()
  await expect(page.getByRole('link', { name: /return home/i })).toHaveAttribute('href', '/')
})
