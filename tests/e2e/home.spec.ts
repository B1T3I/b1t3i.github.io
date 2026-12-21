import photos from '../../src/data/media.json'
import { test, expect } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { searchIndex } from '../../src/services/archive'
const captureDir =
  process.env.CS_AUDIT === 'editorial'
    ? 'artifacts/audit/editorial'
    : process.env.CS_AUDIT === 'after'
      ? 'artifacts/audit/after'
      : 'outputs'
const errors: string[] = []
test.beforeEach(async ({ page }) => {
  errors.length = 0
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('404')) errors.push(message.text())
  })
  if (process.env.CS_STATIC_TEST) {
    const helper = await import('./static')
    await helper.useStaticBuild(page)
  }
})
test.afterEach(() => {
  expect(errors).toEqual([])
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
  test('Home ' + width + ' × ' + height, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'Reproduzir carrossel' })).toBeVisible()
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        Array.from(document.images, (img) => {
          img.loading = 'eager'
          return img.decode()
        }),
      )
    })
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('.fallback')).toHaveCount(0)
    await expect(page.locator('.major')).toHaveCount(4)
    await expect(page.locator('.tool')).toHaveCount(6)
    const issues = await page.evaluate(() => {
      const problems: string[] = []
      if (document.documentElement.scrollWidth > window.innerWidth)
        problems.push('overflow horizontal')
      for (const el of document.querySelectorAll<HTMLElement>(
        'h2,h3,.card,.button,.section-heading,.champion,.poster,.tool,.ctas,.profile,.country,.legal',
      )) {
        if (
          el.scrollWidth > el.clientWidth + 2 ||
          (getComputedStyle(el).overflowY !== 'visible' && el.scrollHeight > el.clientHeight + 2)
        )
          problems.push(el.className + ': ' + el.innerText)
      }
      for (const el of document.querySelectorAll<HTMLElement>(
        '.hero-slide h2,.brazil-feature h2',
      )) {
        const lines = Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight))
        if (lines !== 2) problems.push(el.textContent + ' em ' + lines + ' linhas')
      }
      return problems
    })
    mkdirSync(captureDir, { recursive: true })
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.images, (image) => image.decode()))
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      )
    })
    await page.screenshot({ path: captureDir + '/home-' + width + '.png', fullPage: true })
    if (width === 1366 || width === 390)
      await page.screenshot({ path: captureDir + '/dobra-' + width + '.png' })
    expect(issues).toEqual([])
    if (captureDir !== 'outputs' && (width === 390 || width === 1366)) {
      for (const index of [2, 3, 4]) {
        await page.getByRole('button', { name: 'Mostrar destaque ' + index }).click()
        const slide = page.locator('.hero-slide:not([inert])')
        await expect(slide).toHaveAttribute('aria-label', 'Destaque ' + index)
        await page
          .locator('.hero')
          .screenshot({ path: captureDir + '/hero-' + width + '-' + index + '.png' })
      }
    }
  })
}
test('pesquisa, foco, busca vazia, teclas e rota', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Reproduzir carrossel' }).waitFor()
  await page.keyboard.press('Control+k')
  const input = page.getByRole('searchbox')
  await expect(input).toBeFocused()
  await input.fill('zzz999')
  await expect(page.getByText('Nenhum resultado encontrado')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await page.getByRole('button', { name: 'Abrir busca' }).click()
  await input.fill('toledo')
  await input.press('ArrowDown')
  await expect(page.getByRole('dialog').getByRole('link')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/jogadores\/fallen$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FalleN')
})
test('menu móvel abre, fecha e navega', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Reproduzir carrossel' }).waitFor()
  const opener = page.getByRole('button', { name: 'Abrir menu' })
  await opener.click()
  await page.keyboard.press('Escape')
  await expect(opener).toHaveAttribute('aria-expanded', 'false')
  await opener.click()
  await page.getByRole('navigation', { name: 'Principal móvel' }).getByText('Equipes').click()
  await expect(page).toHaveURL(/equipes$/)
  await expect(page.locator('h1')).toHaveText('Equipes')
})
test('carrossel respeita redução de movimento, setas, retorno e indicadores', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Reproduzir carrossel' })).toBeVisible()
  const active = page.locator('.hero-slide:not([inert]) h2')
  await expect(active).toContainText('Brasil')
  await page.getByRole('button', { name: 'Próximo destaque' }).click()
  await expect(active).toContainText('Astralis')
  await page.getByRole('button', { name: 'Mostrar destaque 3' }).click()
  await expect(active).toContainText('s1mple')
  await page.keyboard.press('ArrowRight')
  await expect(active).toContainText('CS2')
  await page.getByRole('button', { name: 'Próximo destaque' }).click()
  await expect(active).toContainText('Brasil')
  await page.getByRole('button', { name: 'Destaque anterior' }).click()
  await expect(active).toContainText('CS2')
})
test('reprodução automática e pausa', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Pausar carrossel' })).toBeVisible()
  await expect(page.locator('.hero-slide:not([inert]) h2')).toContainText('Astralis', {
    timeout: 16000,
  })
  await page.getByRole('button', { name: 'Pausar carrossel' }).click()
  await expect(page.getByRole('button', { name: 'Reproduzir carrossel' })).toBeVisible()
})
test('links internos e slugs não encontrados', async ({ page }) => {
  await page.goto('/')
  const hrefs = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) => links.map((l) => l.getAttribute('href')!.split('#')[0]))
  const all = [...new Set([...hrefs, ...(await searchIndex()).map((x) => x.href)])]
  for (const href of all)
    expect(await page.evaluate(async (path) => (await fetch(path)).status, href), href).toBe(200)
  for (const path of ['/equipes', '/jogadores', '/majors', '/artigos'])
    expect(await page.evaluate(async (p) => (await fetch(p + '/inexistente')).status, path)).toBe(
      404,
    )
  await page.goto('/majors/inexistente')
  await expect(page.locator('h1')).toContainText('Página não encontrada')
})
test('gesto horizontal em tela tátil', async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const touch = await context.newCDPSession(page)
  await touch.send('Emulation.setTouchEmulationEnabled', { enabled: true })
  await page.goto('/')
  await page.getByRole('button', { name: 'Reproduzir carrossel' }).waitFor()
  await touch.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x: 334, y: 215 }],
  })
  for (let x = 308; x >= 36; x -= 24)
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: 215 }],
    })
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect(page.locator('.hero-slide:not([inert]) h2')).toContainText('Astralis')
})

test('foco permanece nos controles ao trocar de slide a partir de um link', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Reproduzir carrossel' }).waitFor()
  await page.locator('.hero-slide:not([inert]) a').first().focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('button', { name: 'Próximo destaque' })).toBeFocused()
  await expect(page.locator('.hero-slide:not([inert]) h2')).toContainText('Astralis')
})

test('menu em paisagem permite alcançar a última opção', async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 320 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Reproduzir carrossel' }).waitFor()
  await page.getByRole('button', { name: 'Abrir menu' }).click()
  const menu = page.locator('#menu-mobile')
  await expect(menu).toBeVisible()
  expect(await menu.evaluate((el) => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(321)
  await menu.getByText('Ferramentas').click()
  await expect(page).toHaveURL(/ferramentas$/)
})

test('foto inválida mantém título e navegação do pôster', async ({ page }) => {
  await page.route('**/*jonkoping-vaster*', (route) =>
    route.fulfill({ contentType: 'image/webp', body: 'invalid' }),
  )
  await page.goto('/')
  const card = page.locator('.major').first()
  await expect(card.locator('.fallback')).toBeVisible()
  await expect(card.getByRole('heading')).toContainText('Jönköping')
  await card.click()
  await expect(page).toHaveURL(/majors\/jonkoping-2013$/)
})

for (const width of [390, 1366]) {
  test('Créditos e fontes ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 768 })
    await page.goto('/sobre')
    await expect(page.locator('#fontes')).toBeVisible()
    await expect(page.locator('.credits section').last()).toBeVisible()
    await expect(page.locator('#fontes')).toHaveText('Créditos e fontes')
    await expect(page.locator('.credits section')).toHaveCount(7)
    await expect(page.locator('.credits a[href*="creativecommons.org"]')).toHaveCount(
      photos.filter((photo) => photo.status === 'autorizada').length + 1,
    )
    const links = await page
      .locator('.credits a')
      .evaluateAll((els) => els.map((e) => e.getAttribute('href')))
    const license = '/logos/participants/LICENSE'
    for (const photo of photos) expect(links).toContain(photo.page)
    expect(links).toContain(license)
    expect(links.every((link) => link === license || link?.startsWith('https://'))).toBeTruthy()
    expect((await page.request.get(license)).ok()).toBe(true)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    mkdirSync(captureDir, { recursive: true })
    await page.screenshot({ path: captureDir + '/sobre-' + width + '.png', fullPage: true })
  })
}
test('Destaques preservam as edições anteriores e os oito perfis', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.player')).toHaveCount(8)
  await expect(page.locator('.team')).toHaveCount(6)
  await expect(page.locator('.article')).toHaveCount(6)
  await page.locator('.major').last().click()
  await expect(page.locator('h1')).toHaveText('PGL Major Singapore 2026')
  await expect(page.locator('main')).toContainText('molodoy')
  await page.goto('/majors')
  await expect(page.locator('main a[href="/majors/austin-2025"]')).toBeVisible()
})
