import { Toast as BaseToast, type ToastManager } from '@base-ui/react/toast'
import type { ReactNode } from 'react'
import type { Tone } from '../../parts/tone'

// ── Constants ─────────────────────────────────────────────────────────────────

export const TOAST_TIMEOUT = 4000
export const TOAST_LIMIT = 3

const BUSY = 'loading'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ToastAction = { readonly label: string; readonly onClick: () => void }

export type ToastLook = {
  readonly tone?: Tone
  readonly icon?: ReactNode
  readonly busy?: boolean
  readonly action?: ToastAction
}

export type ToastOptions = ToastLook & {
  readonly id?: string
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly timeout?: number
}

export type Toasts = {
  readonly add: (toast: ToastOptions) => string
  readonly update: (id: string, changes: Partial<Omit<ToastOptions, 'id'>>) => void
  readonly close: (id?: string) => void
  readonly manager: ToastManager<ToastLook>
}

// ── Manager ───────────────────────────────────────────────────────────────────

export function createToasts(): Toasts {
  const manager = BaseToast.createToastManager<ToastLook>()
  return {
    manager,
    add: ({ id, title, description, timeout, ...look }) =>
      manager.add({ id, title, description, timeout, type: look.busy ? BUSY : undefined, data: look }),
    update: (id, { title, description, timeout, ...look }) =>
      manager.update(id, (toast) => {
        const data = { ...toast.data, ...look }
        return {
          title: title ?? toast.title,
          description: description ?? toast.description,
          timeout: timeout ?? toast.timeout,
          type: data.busy ? BUSY : undefined,
          data,
        }
      }),
    close: (id) => manager.close(id),
  }
}
