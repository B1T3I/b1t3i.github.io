// Run after build:pages. Serve only files from out, with no external requests.
import { chromium } from '@playwright/test'
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import assert from 'node:assert/strict'

const dir = 'artifacts/audit/editions/block3/portraits'
mkdirSync(dir, { recursive: true })
const slugs = readdirSync('out/majors', { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(d.parentPath, d.name, 'index.html')))
  .map((d) => d.name)
assert.equal(slugs.length, 25)
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
})
const errors = [],
  checks = []
try {
  for (const width of [360, 1366]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 360 ? 800 : 768 },
      reducedMotion: 'reduce',
    })
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url())
      const path = decodeURIComponent(url.pathname)
      const file = resolve('out', '.' + path + (path.endsWith('/') ? 'index.html' : ''))
      if (
        url.origin !== 'http://127.0.0.1' ||
        !file.startsWith(resolve('out') + sep) ||
        !existsSync(file)
      )
        return route.fulfill({ status: 404 })
      return route.fulfill({ path: file })
    })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    const views = [
      ['', '.event-poster'],
      ['?aba=tempo', '.major-timeline'],
      ['?aba=hall', '.major-hall'],
      ...slugs.map((id) => [id + '/', '.exhibit']),
    ]
    for (const [view, selector] of views) {
      await page.goto('http://127.0.0.1/majors/' + view)
      await page.locator(selector).first().waitFor()
      if (selector === '.exhibit') {
        const portraits = page.locator('.roster .portrait img')
        assert.equal(await portraits.count(), 5, view)
        const sources = await portraits.evaluateAll((nodes) =>
          nodes.map((img) => img.getAttribute('src')),
        )
        assert.equal(new Set(sources).size, 5, view)
      }
      await page.evaluate(() => document.fonts.ready)
      const result = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('main img'))
        const broken = []
        await Promise.all(
          imgs.map(async (img) => {
            if (!img.complete) img.loading = 'eager'
            try {
              await img.decode()
            } catch {
              broken.push(img.src)
            }
          }),
        )
        return {
          images: imgs.map((img) => img.getAttribute('src')),
          broken,
          fallback: document.querySelectorAll('main .fallback').length,
          width: document.documentElement.scrollWidth,
        }
      })
      checks.push({ view, viewport: width, ...result })
      if (
        result.broken.length ||
        result.fallback ||
        result.width !== width ||
        !result.images.length
      )
        errors.push([view, width, result.broken, result.fallback, result.width])
      if (
        [
          'katowice-2019/',
          'jonkoping-2013/',
          'singapore-2026/',
          'boston-2018/',
          'cologne-2026/',
          'cologne-2016/',
          'paris-2023/',
          'berlin-2019/',
          'cluj-napoca-2015/',
        ].includes(view)
      ) {
        const capture = async (selector, suffix) => {
          await page
            .locator(selector)
            .evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
          await page.evaluate(
            () =>
              new Promise((resolve) =>
                requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
              ),
          )
          await page.screenshot({
            path: dir + '/' + view.slice(0, -1) + suffix + '-' + width + '.png',
            animations: 'disabled',
          })
        }
        await capture('#campeoes', '')
        await capture('#campeoes .roster', '-roster')
      }
    }
    await page.close()
  }
} finally {
  await browser.close()
  writeFileSync(dir + '/browser.json', JSON.stringify({ checks, errors }, null, 2))
}
console.log(
  checks.length,
  'views',
  checks.flatMap((c) => c.images).length,
  'images',
  errors.length,
  'errors',
)
assert.equal(errors.length, 0, JSON.stringify(errors.slice(0, 3)))
