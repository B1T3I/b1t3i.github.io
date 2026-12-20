import { temporary } from '@/lib/seo/site'
import { ComingSoon } from '@/components/ui/primitives'
export const metadata = temporary('Brasil')
export default function Page() {
  return <ComingSoon title="Brasil" />
}
