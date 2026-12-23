'use client'

import { Box } from '../../blocks/box/box'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'

type KbdOwn = {
  readonly keys: readonly string[]
  readonly children?: undefined
}

export type KbdProps = NativeProps<'kbd', KbdOwn>

export function Kbd({ keys, ...rest }: KbdProps) {
  return (
    <Group dir="ltr" {...rest} {...BARE} as="kbd" gap="seam">
      {keys.map((key) => (
        <Box key={key} as="kbd" look="soft" height="line" shape="key" hug>
          {key}
        </Box>
      ))}
    </Group>
  )
}
