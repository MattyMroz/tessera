'use client'

import { Toast as BaseToast, type ToastObject } from '@base-ui/react/toast'
import CircleAlert from 'lucide-react/icons/circle-alert'
import CircleCheck from 'lucide-react/icons/circle-check'
import Info from 'lucide-react/icons/info'
import LoaderCircle from 'lucide-react/icons/loader-circle'
import TriangleAlert from 'lucide-react/icons/triangle-alert'
import X from 'lucide-react/icons/x'
import type { ReactNode } from 'react'
import type { Tone } from '../../parts/tone'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { TOAST_LIMIT, TOAST_TIMEOUT, type ToastLook, type Toasts } from './toast-manager'

// ── Types ─────────────────────────────────────────────────────────────────────

export { createToasts, type ToastAction, type ToastOptions, type Toasts } from './toast-manager'

export const TOAST_ENTERS = ['none', 'fade', 'slide'] as const

export type ToastEnter = (typeof TOAST_ENTERS)[number]

export type ToasterProps = {
  readonly toasts: Toasts
  readonly 'aria-label': string
  readonly closeLabel: string
  readonly enter?: ToastEnter
  readonly tinted?: boolean
  readonly align?: 'end' | 'center'
  readonly within?: 'window' | 'parent'
  readonly timeout?: number
  readonly limit?: number
  readonly size?: Choices['size']
}

type StackProps = { readonly closeLabel: string; readonly tinted: boolean }

// ── Icons ─────────────────────────────────────────────────────────────────────

const GLYPHS: Readonly<Partial<Record<Tone, ReactNode>>> = {
  success: <CircleCheck />,
  warning: <TriangleAlert />,
  danger: <CircleAlert />,
  info: <Info />,
}

function glyphOf({ busy, icon, tone }: ToastLook): ReactNode {
  if (busy) return <LoaderCircle />
  return icon === undefined && tone !== undefined ? GLYPHS[tone] : icon
}

// ── Parts ─────────────────────────────────────────────────────────────────────

function Card({ toast, closeLabel, tinted }: StackProps & { readonly toast: ToastObject<ToastLook> }) {
  const { close } = BaseToast.useToastManager()
  const look: ToastLook = toast.data ?? {}
  const { tone, busy, action } = look
  const glyph = glyphOf(look)
  const act = (): void => {
    action?.onClick()
    close(toast.id)
  }

  return (
    <BaseToast.Root
      toast={toast}
      swipeDirection={['down', 'left', 'right']}
      data-slot="card"
      data-recipe="surface"
      data-variant="toast"
      data-level="overlay"
      data-material="solid"
      data-tone={tinted && !busy ? tone : undefined}
      data-surface=""
      data-inset="group"
      data-focus="outer"
    >
      <BaseToast.Content data-slot="content">
        <div data-slot="message">
          {glyph != null && (
            <span data-slot="icon" data-tone={busy ? undefined : tone} data-busy={busy ? '' : undefined} aria-hidden="true">
              {glyph}
            </span>
          )}
          <BaseToast.Title render={<div />} data-recipe="text" data-variant="label" data-slot="title" />
          <BaseToast.Description render={<div />} data-recipe="text" data-variant="description" data-slot="description" />
        </div>
        <div data-slot="controls">
          {action !== undefined && (
            <Button variant="soft" size="md" onClick={act}>
              {action.label}
            </Button>
          )}
          <BaseToast.Close render={<Button size="md" icon={<X />} aria-label={closeLabel} />} />
        </div>
      </BaseToast.Content>
    </BaseToast.Root>
  )
}

function Stack({ closeLabel, tinted }: StackProps) {
  const { toasts } = BaseToast.useToastManager<ToastLook>()
  return toasts.map((toast) => <Card key={toast.id} toast={toast} closeLabel={closeLabel} tinted={tinted} />)
}

export function Toaster({ toasts, enter, tinted, align, within, timeout, limit, size, closeLabel, 'aria-label': label }: ToasterProps) {
  const region = (
    <BaseToast.Viewport
      aria-label={label}
      data-component="toast"
      data-recipe="toast"
      data-enter={enter ?? 'slide'}
      data-align={align ?? 'end'}
      data-within={within ?? 'window'}
      data-size={size}
    >
      <Stack closeLabel={closeLabel} tinted={tinted ?? false} />
    </BaseToast.Viewport>
  )
  return (
    <BaseToast.Provider toastManager={toasts.manager} timeout={timeout ?? TOAST_TIMEOUT} limit={limit ?? TOAST_LIMIT}>
      {within === 'parent' ? region : <BaseToast.Portal>{region}</BaseToast.Portal>}
    </BaseToast.Provider>
  )
}
