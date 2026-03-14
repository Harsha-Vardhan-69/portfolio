import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Wait for the heading to become visible (indicates client-side loading/personalization is done)
    // Using a longer timeout for slower environments/hydration
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 15000 })
  })

  test('should load the home page correctly', async ({ page }) => {
    // Check if the page title is correct
    await expect(page).toHaveTitle(/Harsha - Software Tester/)
    
    // Check if the main heading is present and has correct text
    const heading = page.getByRole('heading', { level: 1 })
    await expect(heading).toContainText('Software Testing')
    await expect(heading).toContainText('Professional')
    
    // Check for the professional description
    await expect(page.getByText(/I help teams deliver/i).first()).toBeVisible()
  })

  test('navigation works', async ({ page }) => {
    // Target the desktop navigation specifically
    const headerNav = page.getByRole('navigation', { name: /Main navigation/i })
    const aboutLink = headerNav.getByRole('link', { name: /^About$/i })
    
    await expect(aboutLink).toBeVisible()
    
    // Click and wait for navigation
    await aboutLink.click()
    
    // Verify URL and page content
    await page.waitForURL('**/about')
    await expect(page).toHaveURL(/\/about/)
    
    const aboutHeading = page.getByRole('heading', { name: /About Me/i, level: 1 })
    await expect(aboutHeading).toBeVisible()
  })
})
