import { test, expect } from '@playwright/test'
const pilot = '/majors/cologne-2016'
const folder = 'artifacts/audit/editions/pilot/'
for (const width of [360, 1366]) {
  test('Cologne 2016 · campanha, mapas e acervo · ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 360 ? 800 : 768 })
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (e) => {
      if (e.type() === 'error') errors.push(e.text())
    })
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    await page.goto(pilot)
    const nav = page.getByRole('navigation', { name: 'Seções do campeonato' })
    await expect(nav.locator('[aria-current]')).toHaveText('Visão geral')
    await expect(page.locator('h1')).toHaveText(/ESL One\s+Cologne 2016/i)
    await expect(page.locator('.brazil-title .champion-seal')).toHaveText('Conquista brasileira')
    await expect(page.locator('.journey button')).toHaveCount(5)
    await expect(page.locator('.roster li')).toHaveCount(5)
    await expect(page.locator('.moment-still a')).toHaveCount(2)
    await expect(page.locator('.bracket button')).toHaveCount(7)
    await expect(page.locator('.map-panel')).toHaveCount(2)
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
    await page.locator('.opening-buttons a').last().click()
    await expect(nav.locator('[aria-current]')).toHaveText('Playoffs')
    await expect(page).toHaveURL(/#playoffs$/)
    expect(
      await page
        .locator('#playoffs')
        .evaluate(
          (el) =>
            el.getBoundingClientRect().top >=
            document.querySelector('.chapter-nav')!.getBoundingClientRect().bottom - 1,
        ),
    ).toBeTruthy()
    await expect(page.locator('.bracket .path-on')).toHaveCount(3)
    await page.getByLabel('Trajetória nos playoffs').selectOption('vp')
    await expect(page.locator('.bracket .path-on')).toHaveCount(2)
    const duel = page.locator('.bracket .path-on').last()
    await duel.focus()
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog')
    await expect(dialog).toContainText('Virtus.pro')
    await expect(dialog.locator('.close-match')).toBeFocused()
    await expect(dialog.locator('tbody tr')).toHaveCount(10)
    await page.keyboard.press('Escape')
    await expect(duel).toBeFocused()
    await page.locator('.map-panel button').first().click()
    await expect(dialog.getByRole('button', { name: /Train/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(dialog.locator('tbody tr')).toHaveCount(10)
    await expect(
      dialog.locator('tbody tr').filter({ hasText: 'coldzera' }).locator('td').nth(2),
    ).toHaveText('23')
    await page.screenshot({ path: folder + 'train-' + width + '.png' })
    await dialog.getByRole('button', { name: 'Série completa' }).click()
    await expect(
      dialog.locator('tbody tr').filter({ hasText: 'coldzera' }).locator('td').nth(2),
    ).toHaveText('44')
    await dialog.locator('.close-match').click()
    await expect(page.locator('.map-panel button').first()).toBeFocused()
    await page.getByLabel('Filtrar participantes').selectOption('br')
    await expect(page.locator('.team-list details')).toHaveCount(1)
    await page.locator('.team-list summary').first().click()
    await expect(page.locator('.team-list details')).toContainText('FalleN')
    await page.getByLabel('Equipe dos resultados').selectOption('sk')
    await expect(page.locator('.match-grid button')).toHaveCount(5)
    await page.getByLabel('Fase dos resultados').selectOption('Final')
    await expect(page.locator('.match-grid button')).toHaveCount(1)
    await page.getByLabel('Mapa dos resultados').selectOption('Cache')
    await expect(page.locator('#resultados .no-record')).toBeVisible()
    await page.locator('.switch-stat button').last().click()
    await page.getByLabel('Buscar jogador').fill('coldzera')
    await page.getByLabel('Fase nas estatísticas').selectOption('Final')
    await expect(page.locator('#estatisticas tbody tr')).toHaveCount(1)
    await expect(page.locator('#estatisticas tbody td').nth(2)).toHaveText('44')
    await expect(page.locator('#estatisticas tbody td').nth(3)).toHaveText('20')
    expect(
      await page
        .locator('#estatisticas tbody th')
        .first()
        .evaluate((el) => el.clientWidth),
    ).toBeGreaterThan(95)
    await page.locator('.edition-end summary').click()
    expect(await page.locator('.edition-end li a').count()).toBeGreaterThan(2)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(errors).toEqual([])
  })
}
test('Cologne 2016 · entrada direta e retorno aos filtros', async ({ page }) => {
  await page.goto(pilot + '#final')
  await expect(page.locator('.chapter-nav [aria-current]')).toHaveText('Grande final')
  await page.goto('/majors?year=2016&br=1')
  await page.locator('.event-poster[href*="cologne-2016"]').click()
  await page.getByRole('link', { name: 'Voltar à galeria' }).click()
  await expect(page).toHaveURL(/year=2016&br=1/)
  await expect(page.locator('.event-poster')).toHaveCount(2)
})
