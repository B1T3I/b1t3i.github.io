import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo/site'
import { gallery } from '@/services/majors'
export const dynamic = 'force-static'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return []
  const origin = siteUrl.origin
  return ['/', '/majors/', ...(await gallery()).map((e) => '/majors/' + e.id + '/')].map(
    (path) => ({ url: origin + path }),
  )
}
