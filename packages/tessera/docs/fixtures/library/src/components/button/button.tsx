import type { ComponentPropsWithRef, ReactNode } from 'react'
import { ring } from '../../blocks/ring/ring'
import { Row } from '../../blocks/row/row'

export const BUTTON_VARIANTS = ['solid', 'soft', 'raised', 'ghost'] as const

const FIRST = 'solid'

type Look =
  | { readonly variant: 'soft' | 'ghost'; readonly tone: 'danger' }
  | { readonly variant?: (typeof BUTTON_VARIANTS)[number] | undefined; readonly tone?: undefined }

type Content =
  | { readonly children: ReactNode; readonly icon?: ReactNode; readonly label?: string }
  | { readonly children?: undefined; readonly icon: ReactNode; readonly label: string }

type Native = Omit<ComponentPropsWithRef<'button'>, 'children' | 'className' | 'style'>

export type ButtonProps = Native & Look & Content & { readonly busy?: boolean }

export function Button({ variant, tone, label, icon, busy, children, ...rest }: ButtonProps) {
  return (
    <button {...ring('outside')} {...rest} data-look={variant ?? FIRST} data-tone={tone} aria-label={label} aria-busy={busy ?? false}>
      <Row icon={icon}>{children}</Row>
    </button>
  )
}
