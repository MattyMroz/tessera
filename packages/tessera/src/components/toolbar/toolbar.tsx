'use client'

import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { Fragment, useRef } from 'react'
import { useControlled } from '../../behavior/controlled'
import { useOverflow } from '../../behavior/overflow/overflow'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Pill } from '../../blocks/pill/pill'
import { Split } from '../../blocks/split/split'
import { Track } from '../../blocks/track/track'
import { focusEnd } from './toolbar-drive'
import { MoreTools } from './toolbar-more'
import { gatherSections, Tools, type ToolbarItem, type ToolbarSection } from './toolbar-tool'

export type { ToolbarItem, ToolbarSection } from './toolbar-tool'

type ToolbarOwn = {
  readonly label: string
  readonly items: readonly (ToolbarItem | ToolbarSection)[]
  readonly moreLabel: string
  readonly value?: string | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((id: string) => void) | undefined
}

export type ToolbarProps = NativeProps<'div', ToolbarOwn>

export function Toolbar({ label, items, moreLabel, value, defaultValue, onValueChange, onKeyDown, ...rest }: ToolbarProps) {
  const bar = useRef<HTMLDivElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const [chosen, choose] = useControlled<string | undefined>(value, defaultValue, (id) => id !== undefined && onValueChange?.(id))
  const surplus = useOverflow(bar, more)
  const sections = gatherSections(items)
  const members = sections.flatMap((section, index) => [...(index > 0 ? [undefined] : []), ...section.items.map(({ id }) => id)])
  const isHidden = (id: string): boolean => surplus.includes(members.indexOf(id))
  const hidden = sections.map((section) => ({ ...section, items: section.items.filter(({ id }) => isHidden(id)) })).filter((section) => section.items.length > 0)
  return (
    <BaseToolbar.Root
      {...rest}
      {...BARE}
      aria-label={label}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        focusEnd(event)
      }}
      render={
        <Track ref={bar} look="float" share="content" more={<MoreTools ref={more} label={moreLabel} sections={hidden} chosen={chosen} choose={choose} />} />
      }
    >
      <Pill look="hover" />
      <Pill look="chosen" />
      {sections.map((section, index) => (
        <Fragment key={section.items[0]?.id}>
          {index > 0 && <BaseToolbar.Separator render={<Split axis="column" />} />}
          <Tools section={section} isHidden={isHidden} chosen={chosen} choose={choose} />
        </Fragment>
      ))}
    </BaseToolbar.Root>
  )
}
