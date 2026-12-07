'use client'

import Link from 'next/link'
import { forwardRef, type ComponentProps } from 'react'
import { canonicalHref } from '@/lib/canonical-links'

const CanonicalLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof Link>>(
  function CanonicalLink({ href, ...props }, ref) {
    const resolved = typeof href === 'string' ? canonicalHref(href) : href
    return <Link {...props} href={resolved} ref={ref} />
  },
)

export default CanonicalLink
