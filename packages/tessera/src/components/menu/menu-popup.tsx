'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import { useState, type ReactNode } from 'react'
import { useAnchor, type AnchorWay } from '../../behavior/anchor'
import { SubmenuScope } from '../../behavior/submenu/use-submenu'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Pill } from '../../blocks/pill/pill'
import { Rows } from '../../blocks/row/row'
import { Surface } from '../../blocks/surface/surface'
import { View } from '../../blocks/view/view'

type MenuPopupProps = { readonly way: AnchorWay; readonly children: ReactNode }

export function MenuPopup({ way, children }: MenuPopupProps) {
  const [list, setList] = useState<HTMLElement | null>(null)
  const place = useAnchor(way)
  return (
    <BaseMenu.Positioner {...place} render={<Layer place="anchor" />}>
      <BaseMenu.Popup {...LAYER_CONTENT}>
        <Surface level="popup">
          <View tabIndex={undefined}>
            <Rows ref={setList} role="presentation">
              <Pill look="hover" />
              <SubmenuScope list={list}>{children}</SubmenuScope>
            </Rows>
          </View>
        </Surface>
      </BaseMenu.Popup>
    </BaseMenu.Positioner>
  )
}
