'use client'

import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import Ellipsis from 'lucide-react/icons/ellipsis'
import { Fragment, type Ref } from 'react'
import { Box } from '../../blocks/box/box'
import { ring } from '../../blocks/ring/ring'
import { Menu, MenuCheckItem, MenuItem, MenuLine, MenuRadioGroup, MenuRadioItem } from '../menu/menu'
import { isChoice, type Choice, type ToolbarItem, type ToolbarSection } from './toolbar-tool'

type MoreToolsProps = Choice & { readonly label: string; readonly sections: readonly ToolbarSection[]; readonly ref: Ref<HTMLButtonElement> }

export function MoreTools({ label, sections, chosen, choose, ref }: MoreToolsProps) {
  const tile = <Box as="button" {...ring('inside')} look="ghost" icon={<Ellipsis />} data-press="" hidden />
  return (
    <Menu trigger={<BaseToolbar.Button ref={ref} aria-label={label} render={tile} />}>
      {sections.map(({ items }, index) => (
        <Fragment key={items[0]?.id}>
          {index > 0 && <MenuLine />}
          {items.some(isChoice) && (
            <MenuRadioGroup value={chosen ?? ''} onValueChange={choose}>
              {items.filter(isChoice).map(({ id, title, shortcut, disabled }) => (
                <MenuRadioItem key={id} value={id} shortcut={shortcut} disabled={disabled}>
                  {title}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          )}
          {items.map((tool) => (
            <HiddenTool key={tool.id} tool={tool} />
          ))}
        </Fragment>
      ))}
    </Menu>
  )
}

function HiddenTool({ tool }: { readonly tool: ToolbarItem }) {
  const { title, icon, shortcut, disabled, checked, onSelect, onCheckedChange } = tool
  if (onSelect) {
    return (
      <MenuItem icon={icon} shortcut={shortcut} disabled={disabled} onSelect={onSelect}>
        {title}
      </MenuItem>
    )
  }
  return onCheckedChange ? (
    <MenuCheckItem shortcut={shortcut} disabled={disabled} checked={checked} onCheckedChange={onCheckedChange}>
      {title}
    </MenuCheckItem>
  ) : null
}
