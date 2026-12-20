import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo/site'
export const dynamic = 'force-static'
export default function robots(): MetadataRoute.Robots {
  return siteUrl
    ? {
        rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },
        sitemap: new URL('sitemap.xml', siteUrl).href,
      }
    : { rules: { userAgent: '*', disallow: '/' } }
}
