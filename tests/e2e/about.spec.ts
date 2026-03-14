import { test, expect } from '@playwright/test'

test.describe('About Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about')
  })

  test('should load the about page correctly', async ({ page }) => {
    // Check if the page title is correct (Next.js default from layout)
    await expect(page).toHaveTitle(/Harsha - Software Tester/)
    
    // Check if the main heading is present
    const heading = page.getByRole('heading', { name: /About Me/i, level: 1 })
    await expect(heading).toBeVisible()
    
    // Check for specific content (Cognizant/Programmer Analyst)
    await expect(page.getByText('Programmer Analyst').first()).toBeVisible()
    await expect(page.getByText('Cognizant').first()).toBeVisible()
  })

  test('should display skills section', async ({ page }) => {
    // Check for skills mentioned in README
    // Use first() if there are duplicates (e.g. in text description and in list)
    await expect(page.getByText('Selenium WebDriver').first()).toBeVisible()
    await expect(page.getByText('TestNG').first()).toBeVisible()
    await expect(page.getByText('SoapUI').first()).toBeVisible()
  })
})
