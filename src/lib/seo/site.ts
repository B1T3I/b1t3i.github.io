export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null
export function temporary(title: string) {
  return { title, robots: { index: false, follow: false } }
}
