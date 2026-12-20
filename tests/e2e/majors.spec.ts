import { test, expect } from '@playwright/test'
import { mkdirSync } from 'node:fs'
const folder = 'artifacts/audit/gallery'
mkdirSync(folder, { recursive: true })
test.beforeEach(async ({ page }) => {
  if (process.env.CS_STATIC_TEST) await (await import('./static')).useStaticBuild(page)
  page.on('pageerror', (e) => {
    throw e
  })
  page.on('console', (m) => {
    if (m.type() === 'error') throw Error(m.text())
  })
})
for (const [width, height] of [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
]) {
  test('Galeria ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/majors')
    await expect(page.locator('.event-poster')).toHaveCount(25)
    await expect(page.locator('.brazil-win')).toHaveCount(3)
    await expect(page.locator('.archive-tabs button').first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    if (width === 390 || width === 1366) {
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = 'eager'
            return img.decode()
          }),
        )
      })
      await expect(page.locator('.fallback')).toHaveCount(0)
      await page.screenshot({ path: folder + '/majors-' + width + '.png', fullPage: true })
    }
    expect(
      await page
        .locator('.event-poster h3')
        .evaluateAll((els) =>
          els.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent),
        ),
    ).toEqual([])
  })
}
test('Filtros, URL, sequência, recordes e fichas', async ({ page }) => {
  await page.goto('/majors')
  await page.getByRole('button', { name: 'Conquistas do Brasil' }).click()
  const cards = page.locator('.event-poster')
  await expect(cards).toHaveCount(3)
  await page.getByRole('button', { name: 'Filtros', exact: true }).click()
  await page.getByRole('combobox', { name: 'Ano', exact: true }).selectOption('2016')
  await expect(cards).toHaveCount(2)
  await page.reload()
  await expect(cards).toHaveCount(2)
  await page.getByLabel('Buscar Major').fill('lumin')
  await expect(cards).toHaveCount(1)
  await page.getByLabel('Buscar Major').fill('xxxxxx')
  await expect(cards).toHaveCount(0)
  await page.getByText('Limpar filtros').click()
  await page.getByLabel('Ordenação').selectOption('premio')
  await expect(cards.first()).toContainText('Stockholm')
  await page.getByRole('button', { name: 'Linha do tempo' }).click()
  await expect(page.locator('.major-timeline li')).toHaveCount(25)
  await expect(page.locator('.won-br')).toHaveCount(3)
  await expect(page.locator('.major-timeline')).toBeVisible()
  await page.screenshot({ path: folder + '/timeline.png', fullPage: true })
  await page.getByRole('button', { name: 'Hall da Fama' }).click()
  await page.reload()
  await expect(page.locator('.major-hall')).toContainText('dupreeh')
  await expect(page.locator('.major-hall table')).toHaveCount(5)
  await expect(page.locator('.major-hall table').last()).toBeVisible()
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      Array.from(document.images, (img) => {
        img.loading = 'eager'
        return img.decode()
      }),
    )
  })
  await page.screenshot({ path: folder + '/hall.png', fullPage: true })
  await page.setViewportSize({ width: 360, height: 800 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  await page.getByRole('button', { name: 'Linha do tempo' }).click()
  await expect(page.locator('.major-timeline')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  await page.setViewportSize({ width: 1366, height: 768 })
  await page.getByRole('button', { name: 'Edições' }).click()
  await expect(cards).toHaveCount(25)
  const urls = await cards.evaluateAll((els) => els.map((el) => el.getAttribute('href')!))
  for (const href of urls)
    expect(await page.evaluate(async (h) => (await fetch(h)).status, href), href).toBe(200)
  await cards.first().click()
  await expect(page.locator('.dossier')).toContainText('Stockholm')
  await page.screenshot({ path: folder + '/edition.png', fullPage: true })
  await page.getByText('Voltar à galeria').click()
  await expect(cards).toHaveCount(25)
})
