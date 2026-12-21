'use client'

import { Button, type ButtonLinkProps } from '@mattymroz/tessera/button'
import Link from 'next/link'

export function LinkButton(props: ButtonLinkProps) {
  return <Button {...props} link={Link} />
}
