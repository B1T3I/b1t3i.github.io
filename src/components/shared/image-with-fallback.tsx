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
  const [failed, setFailed] = useState(false)
  if (failed)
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
      preload={priority}
      onError={() => setFailed(true)}
    />
  )
}
