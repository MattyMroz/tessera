import { Toast as BaseToast } from '@base-ui/react/toast'
import type { ReactNode } from 'react'
import type { MARK_TONES } from '../../blocks/mark/mark'

export type ToastAction = { readonly title: string; readonly onSelect: () => void }

export type ToastProps = {
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly tone?: (typeof MARK_TONES)[number] | undefined
  readonly icon?: ReactNode
  readonly busy?: boolean | undefined
  readonly action?: ToastAction | undefined
  readonly closeLabel: string
  readonly onClose?: (() => void) | undefined
}

export type ShownToast = ToastProps & { readonly seen: number }

export const toasts = BaseToast.createToastManager<ShownToast>()

const stacks = new Set<symbol>()

export function holdStack(): () => void {
  const stack = Symbol('stack of toasts')
  stacks.add(stack)
  return () => stacks.delete(stack)
}

export function hasStack(): boolean {
  return stacks.size > 0
}
