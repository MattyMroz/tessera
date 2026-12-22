'use client'

import { Link, type LinkProps } from '@mattymroz/tessera/link'
import NextLink from 'next/link'

export function PageLink(props: Omit<LinkProps, 'link' | 'external'>) {
  return <Link {...props} link={NextLink} />
}
