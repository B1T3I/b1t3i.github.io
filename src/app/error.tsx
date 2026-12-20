'use client'
import { ErrorState } from '@/components/ui/primitives'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <ErrorState reset={reset} />
}
