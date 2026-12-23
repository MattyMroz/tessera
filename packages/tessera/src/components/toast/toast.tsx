'use client'

import type { ToastManagerAddOptions } from '@base-ui/react/toast'
import { readPillar } from '../../behavior/pillar'
import { hasStack, toasts, type ToastProps } from './toast-manager'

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

function describe(props: ToastProps): ToastManagerAddOptions<ToastProps> {
  const { title, description, tone, busy, onClose } = props
  const stays = tone === 'danger' || busy
  return { title, description, data: props, timeout: stays ? 0 : readPillar(document.documentElement, '--ts-motion-toast-stay'), onClose }
}
