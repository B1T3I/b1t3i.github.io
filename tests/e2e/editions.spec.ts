import { test, expect } from '@playwright/test'
import { localEditions } from '../../src/repositories/major-local'
import { localRecord } from '../../prisma/records'
import { describe } from '../../src/services/major-domain'
import { mkdirSync } from 'node:fs'
const dir = 'artifacts/audit/editions/block2'
mkdirSync(dir, { recursive: true })
const editions = localEditions().map(describe)
test('25 fichas e arquivos de estatísticas com referências válidas', async ({ request }) => {
  for (const e of editions) {
    const path = '/majors/' + e.id
    const [page, response] = await Promise.all([
      request.get(path),
      request.get(path + '/estatisticas.json'),
    ])
    expect(page.status(), path).toBe(200)
    expect(response.status(), path).toBe(200)
    const html = await page.text()
    expect(html).toContain('class="exhibit' + (e.brazil ? ' brazil-title' : '') + '"')
    for (const id of [
      'campeoes',
      'historia',
      'playoffs',
      'final',
      'resultados',
      'estatisticas',
      'participantes',
    ])
      expect(html).toContain('id="' + id + '"')
    const {
      competition: { teams, matches },
      scores,
    } = localRecord(e.id)
    const data = await response.json()
    const ids = new Set(matches.map((m) => m.id))
    for (const id of Object.keys(data)) expect(ids.has(id)).toBe(true)
    for (const match of matches) {
      const registered = new Set(
        teams
          .filter((t) => [match.a, match.b].includes(t.id))
          .flatMap((t) => t.players.map((p) => p.id)),
      )
      for (const [i] of match.maps.entries()) {
        const rows = data[match.id]?.[i] ?? []
        expect(rows.length).toEqual(scores[match.id][i].length)
        expect(rows.every((p: { id: string }) => registered.has(p.id))).toBeTruthy()
      }
    }
  }
})
test('Jönköping 2014 preserva o resultado oficial sem rounds da Overpass anulada', async ({
  page,
}) => {
  await page.goto('/majors/jonkoping-2014')
  await page.locator('.journey button').filter({ hasText: 'fnatic' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.locator('h2')).toContainText('2 × 1')
  await expect(dialog.locator('.dialog-map')).toHaveCount(2)
  await expect(dialog.locator('.map-options')).not.toContainText('Overpass')
  await expect(dialog).toContainText('desistência')
  await expect(dialog).toContainText('Sem registro confiável')
  await page.screenshot({ path: dir + '/jonkoping-2014-dialog.png' })
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
})
test('Galeria em 360 e 1366 px · cores, títulos e caminhos dos 25 campeões', async ({ page }) => {
  test.setTimeout(150000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  for (const e of editions) {
    await page.goto('/majors/' + e.id, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('h1')).toHaveText(e.name)
    await expect(page.locator('.roster .portrait img')).toHaveCount(5)
    await expect(page.locator('.champion-seal')).toHaveCount(e.brazil ? 1 : 0)
    await expect(page.locator('.bracket-game.path-on').first()).toBeVisible()
    await expect(page.locator('.journey li:last-child')).toContainText('Final')
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        Array.from(document.querySelectorAll<HTMLImageElement>('.exhibit-hero img'), (img) =>
          img.decode(),
        ),
      )
    })
    for (const width of [1366, 360]) {
      await page.setViewportSize({ width, height: width === 360 ? 800 : 768 })
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        e.id + ' · ' + width,
      ).toBe(width)
      if (
        e.brazil ||
        ['jonkoping-2014', 'rio-2022', 'shanghai-2024', 'cluj-napoca-2015'].includes(e.id)
      )
        await page.screenshot({ path: dir + '/' + e.id + '-' + width + '.png' })
    }
  }
  expect(errors).toEqual([])
})
