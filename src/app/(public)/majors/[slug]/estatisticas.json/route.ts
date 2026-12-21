import { gallery } from '@/services/majors'
import { statistics } from '@/services/dossier'
export const dynamic = 'force-static'
export const dynamicParams = false
export async function generateStaticParams() {
  return (await gallery()).map((e) => ({ slug: e.id }))
}
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!(await gallery()).some((e) => e.id === slug)) return new Response(null, { status: 404 })
  return Response.json(await statistics(slug))
}
