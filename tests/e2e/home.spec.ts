import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/** Console errors include Content Security Policy violations, so the page must have none. */
function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}

test('home page offers the teacher and student routes', async ({ page }) => {
  const errors = collectConsoleErrors(page)
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Build a great AI prompt in under a minute',
  )
  await expect(page.getByRole('heading', { name: "I'm a teacher" })).toBeVisible()
  await expect(page.getByRole('heading', { name: "I'm a student" })).toBeVisible()
  await expect(page.getByTestId('build-info')).toHaveText(/^v\d+\.\d+\.\d+/)
  // vite preview serves /config.json as production, so there is no staging banner.
  await expect(page.getByText('Staging: a test version')).toHaveCount(0)

  expect(errors).toEqual([])
})

test('staging shows a banner', async ({ page }) => {
  await page.route('/config.json', (route) => route.fulfill({ json: { env: 'staging' } }))
  await page.goto('/')

  await expect(page.getByText('Staging: a test version, not the live site')).toBeVisible()
})

test('home page has no serious accessibility problems', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  const serious = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical',
  )
  expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([])
})

test('the temporary launcher test page loads without errors', async ({ page }) => {
  const errors = collectConsoleErrors(page)
  await page.goto('/spike/launchers.html')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Launcher test')
  await expect(page.getByRole('button', { name: 'ChatGPT: copy, then open' })).toBeVisible()
  await expect(page.getByTestId('prompt-length')).toHaveText(/\d[\d,]* characters/)

  expect(errors).toEqual([])
})
