'use client'

import X from 'lucide-react/icons/x'
import type { ComponentProps, ReactNode } from 'react'

import type { Unstyled } from '../../parts/unstyled'
import { Button } from '../button/button'
import { Text } from '../text/text'

type Dismiss = { readonly onDismiss: () => void; readonly dismissLabel: string } | { readonly onDismiss?: undefined; readonly dismissLabel?: undefined }

export type BannerProps = Unstyled<ComponentProps<'div'>, 'children' | 'role' | 'aria-label'> &
  Dismiss & {
    readonly 'aria-label': string
    readonly variant?: 'island' | 'edge'

    readonly icon?: ReactNode
    readonly action?: ReactNode
    readonly children: ReactNode
  }

export function Banner({ variant, icon, action, onDismiss, dismissLabel, children, ...props }: BannerProps) {
  return (
    <div
      {...props}
      role="region"
      data-component="banner"
      data-recipe="banner"
      data-variant={variant ?? 'island'}
      data-surface=""
      data-inset="group"
    >
      {icon != null && <span data-slot="icon">{icon}</span>}
      <Text as="div" data-slot="message">
        {children}
      </Text>
      {(action != null || onDismiss) && (
        <div data-slot="controls">
          {action}
          {onDismiss && <Button aria-label={dismissLabel} icon={<X />} onClick={onDismiss} />}
        </div>
      )}
    </div>
  )
}
