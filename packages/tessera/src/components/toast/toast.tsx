'use client'

import type { ToastManagerAddOptions } from '@base-ui/react/toast'
import { readPillar } from '../../behavior/pillar'
import { hasStack, toasts, type ShownToast, type ToastProps } from './toast-manager'

export type { ToastAction, ToastProps } from './toast-manager'

export type ToastHandle = {
  readonly update: (changes: Partial<ToastProps>) => void
  readonly close: () => void
}

export function toast(props: ToastProps): ToastHandle {
  if (!hasStack()) throw new Error('Nothing can show a toast: Tessera has to stand around the app')
  let last = props
  const id = toasts.add(describe(last))
  return {
    update(changes) {
      last = { ...last, ...changes }
      toasts.update(id, describe(last))
    },
    close: () => toasts.close(id),
  }
}

function describe(props: ToastProps): ToastManagerAddOptions<ShownToast> {
  const { title, description, tone, busy, onClose } = props
  const root = document.documentElement
  const [seen, stay] = [readPillar(root, '--ts-layout-seen'), readPillar(root, '--ts-motion-toast-stay')]
  return { title, description, data: { ...props, seen }, timeout: tone === 'danger' || busy ? 0 : stay, onClose }
}
