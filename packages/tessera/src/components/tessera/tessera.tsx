'use client'

import type { ReactNode } from 'react'
import { usePageDirection } from '../../behavior/direction'
import { LinkScope, type LinkComponent } from '../../behavior/link-scope'
import { useFirstOnPage } from '../../behavior/page-seat'
import type { Choices } from '../../theme/choices'
import { PlaceScope } from '../../theme/place'
import { ThemeScope } from '../../theme/theme-scope'
import { ToastStack } from '../toast/toast-stack'
import { PageThings } from './page-things'

export type TesseraProps = Choices & { readonly link?: LinkComponent | undefined; readonly toastLabel?: string | undefined; readonly children: ReactNode }

export function Tessera({ link, toastLabel, children, ...app }: TesseraProps) {
  const isFirst = useFirstOnPage()
  const direction = usePageDirection()
  return (
    <ThemeScope app={app}>
      <LinkScope link={link}>
        <PlaceScope dir={direction}>
          {isFirst && <ToastStack label={toastLabel} />}
          {children}
          {isFirst && <PageThings />}
        </PlaceScope>
      </LinkScope>
    </ThemeScope>
  )
}
