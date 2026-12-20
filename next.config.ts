import type { NextConfig } from 'next'
const pages = process.env.GITHUB_PAGES === 'true'
const config: NextConfig = {
  ...(pages ? { output: 'export', trailingSlash: true } : {}),
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: pages, formats: ['image/avif', 'image/webp'] },
}
export default config
