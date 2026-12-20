'use client'
import Image from 'next/image'
import { useState } from 'react'
export function ImageWithFallback({
  src,
  alt = '',
  sizes,
  className,
  priority = false,
}: {
  src: string
  alt?: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState<string | null>(null)
  if (failed === src)
    return (
      <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className="fallback" />
    )
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      fill
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(src)}
    />
  )
}
