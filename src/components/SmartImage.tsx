import { useState } from 'react'

/**
 * Renders the brand's own CDN photography when it can be reached, and falls back
 * to the packaged asset when it cannot.
 *
 * Two environments need different sources: a deployed build can load
 * media.zesttee.com directly at full resolution, while the offline single-file
 * preview blocks external hosts entirely. Rather than pick one, this tries the
 * remote first and swaps on error.
 */
export default function SmartImage({
  remote,
  fallback,
  alt,
  className,
  loading = 'lazy',
}: {
  /** Original asset on the brand CDN. Omit to use the packaged file only. */
  remote?: string
  /** Packaged asset committed to this repo. Always present. */
  fallback: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}) {
  const [src, setSrc] = useState(remote ?? fallback)

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => {
        if (src !== fallback) setSrc(fallback)
      }}
    />
  )
}
