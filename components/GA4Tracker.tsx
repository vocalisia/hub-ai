'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

// The inline layout config covers the initial document, including hydration.
// Keep the last page across component remounts so SPA navigation still records once.
let lastPagePath: string | null = null

export default function GA4Tracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (typeof window === 'undefined') return
    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '')
    if (lastPagePath === null) {
      lastPagePath = url
      return
    }
    if (lastPagePath === url || typeof (window as any).gtag !== 'function') return
    lastPagePath = url
    ;(window as any).gtag('config', 'G-PE4BF17GKG', { page_path: url })
  }, [pathname, searchParams])

  return null
}
