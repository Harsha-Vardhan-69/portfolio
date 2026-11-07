import { expect, test } from '@playwright/test'

test('home page exposes primary navigation and contact journey', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()

  await page.getByRole('link', { name: /get in touch/i }).first().click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.getByRole('heading', { level: 1, name: /let's build better software/i })).toBeVisible()
})

test('project details open and close with the keyboard', async ({ page }) => {
  await page.goto('/projects')

  await page.getByRole('button', { name: /open project details/i }).first().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('home page matches the approved desktop visual baseline', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page).toHaveScreenshot('home-desktop.png', {
    animations: 'disabled',
    caret: 'hide',
    fullPage: true,
  })
})

test('contact page matches the approved mobile visual baseline', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/contact')

  await expect(page).toHaveScreenshot('contact-mobile.png', {
    animations: 'disabled',
    caret: 'hide',
    fullPage: true,
  })
})
