// Alternativa local para ambientes que não permitem sockets de loopback.
// Usa HTML e segmentos RSC do build. O caminho normal do CI executa next start.
import type { Page } from '@playwright/test'
import { existsSync } from 'node:fs'
import path from 'node:path'
export async function useStaticBuild(page: Page) {
  await page.route('**/*', async (route) => {
    const req = route.request(),
      url = new URL(req.url()),
      p = decodeURIComponent(url.pathname),
      h = req.headers()
    let file: string,
      status = 200,
      contentType: string | undefined
    if (url.hostname !== '127.0.0.1') return route.abort()
    if (p.startsWith('/_next/static/')) file = '.next/' + p.slice(7)
    else if (p === '/_next/image') file = 'public' + url.searchParams.get('url')
    else if (p.startsWith('/images/') || p.startsWith('/logos/')) file = 'public' + p
    else if (['/icon.svg', '/robots.txt', '/sitemap.xml'].includes(p)) {
      file = '.next/server/app' + p + '.body'
      contentType = p === '/icon.svg' ? 'image/svg+xml' : 'text/plain'
    } else {
      const base = '.next/server/app' + (p === '/' ? '/index' : p)
      if (h.rsc === '1') {
        contentType = 'text/x-component'
        const seg = h['next-router-segment-prefetch']
        file = seg
          ? base + '.segments/' + (seg === '/' ? '_index' : seg.replace(/^\//, '')) + '.segment.rsc'
          : base + '.rsc'
        if (!existsSync(file) && seg) return route.fulfill({ status: 204 })
      } else file = base + '.html'
      if (!existsSync(file)) {
        status = 404
        file = '.next/server/app/_not-found.html'
      }
    }
    if (
      !['.next', 'public'].some((dir) =>
        path.resolve(file).startsWith(path.resolve(dir) + path.sep),
      ) ||
      !existsSync(file)
    )
      return route.fulfill({ status: 404 })
    return route.fulfill({ path: file, status, contentType })
  })
}
