import { temporary } from '@/lib/seo/site'
import { ComingSoon } from '@/components/ui/primitives'
export const metadata = temporary('Artigos')
export default function Page() {
  return <ComingSoon title="Artigos" />
}
