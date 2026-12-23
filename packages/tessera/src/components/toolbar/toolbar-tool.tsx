'use client'

import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import type { ReactNode } from 'react'
import { writeAriaHotkey } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import { Box } from '../../blocks/box/box'
import { ring } from '../../blocks/ring/ring'
import { TILE_GROUP } from '../../blocks/track/track'

type Tool = {
  readonly id: string
  readonly title: string
  readonly icon?: ReactNode
  readonly shortcut?: string | undefined
  readonly disabled?: boolean | undefined
}

type ToolbarChoice = Tool & { readonly onSelect?: undefined; readonly checked?: undefined; readonly onCheckedChange?: undefined }

type ToolbarAction = Tool & { readonly onSelect: () => void; readonly checked?: undefined; readonly onCheckedChange?: undefined }

type ToolbarSwitch = Tool & { readonly onSelect?: undefined; readonly checked: boolean; readonly onCheckedChange: (checked: boolean) => void }

export type ToolbarItem = ToolbarChoice | ToolbarAction | ToolbarSwitch

export type ToolbarSection = { readonly title?: string | undefined; readonly items: readonly ToolbarItem[] }

export type Choice = { readonly chosen: string | undefined; readonly choose: (id: string) => void }

type ToolsProps = Choice & { readonly section: ToolbarSection; readonly isHidden: (id: string) => boolean }

type ToolTileProps = Choice & { readonly tool: ToolbarItem; readonly isHidden: boolean }

export function isChoice(tool: ToolbarItem): tool is ToolbarChoice {
  return tool.onSelect === undefined && tool.onCheckedChange === undefined
}

export function gatherSections(items: readonly (ToolbarItem | ToolbarSection)[]): readonly ToolbarSection[] {
  return items.reduce<readonly ToolbarSection[]>((sections, item) => {
    if ('items' in item) return [...sections, item]
    const last = sections.at(-1)
    return last && last.title === undefined ? [...sections.slice(0, -1), { items: [...last.items, item] }] : [...sections, { items: [item] }]
  }, [])
}

export function Tools({ section, isHidden, ...choice }: ToolsProps) {
  const { title, items } = section
  return (
    <BaseToolbar.Group {...TILE_GROUP} role={items.every(isChoice) ? 'radiogroup' : 'group'} aria-label={title}>
      {items.map((tool) => (
        <ToolTile key={tool.id} {...choice} tool={tool} isHidden={isHidden(tool.id)} />
      ))}
    </BaseToolbar.Group>
  )
}

function ToolTile({ tool, isHidden, chosen, choose }: ToolTileProps) {
  const system = useSystem()
  const { id, title, icon, shortcut, disabled, checked, onSelect, onCheckedChange } = tool
  const isAlone = icon !== undefined
  const role = isChoice(tool) ? { role: 'radio', 'aria-checked': id === chosen } : { 'aria-pressed': checked }
  const tip = { 'data-tip': isAlone || shortcut === undefined ? undefined : title, 'data-tip-shortcut': shortcut }
  const use = (): void => (onSelect ? onSelect() : onCheckedChange ? onCheckedChange(!checked) : choose(id))
  return (
    <BaseToolbar.Button
      {...role}
      disabled={disabled === true || isHidden}
      focusableWhenDisabled={!isHidden}
      aria-label={isAlone ? title : undefined}
      aria-keyshortcuts={shortcut && writeAriaHotkey(shortcut, system)}
      onClick={use}
      render={<Box as="button" {...ring('inside')} {...tip} look="ghost" icon={icon} data-press="" />}
    >
      {isAlone ? undefined : title}
    </BaseToolbar.Button>
  )
}
