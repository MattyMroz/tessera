'use client'

import { useControlled } from '../../behavior/controlled'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Rows } from '../../blocks/row/row'
import { Section, type SectionWords } from '../accordion/section'
import type { HeadingProps } from '../heading/heading'

type CollapsibleOwn = SectionWords & {
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly level?: HeadingProps['level'] | undefined
  readonly disabled?: boolean | undefined
}

export type CollapsibleProps = NativeProps<'div', CollapsibleOwn>

export function Collapsible({ title, icon, end, open, defaultOpen, onOpenChange, level, disabled, children, ...rest }: CollapsibleProps) {
  const [isOpen, setOpen] = useControlled(open, defaultOpen === true, onOpenChange)
  return (
    <Rows {...rest} {...BARE}>
      <Section level={level} title={title} icon={icon} end={end} isOpen={isOpen} disabled={disabled} onTurn={() => setOpen(!isOpen)}>
        {children}
      </Section>
    </Rows>
  )
}
