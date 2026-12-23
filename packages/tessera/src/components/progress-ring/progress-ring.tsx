'use client'

import { Bar } from '../../blocks/bar/bar'
import type { NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Text } from '../../blocks/text/text'
import { ProgressRoot, type ProgressOwn } from '../progress/progress-root'

export type ProgressRingProps = NativeProps<'div', ProgressOwn & { readonly bare?: boolean | undefined }>

export function ProgressRing({ bare, ...rest }: ProgressRingProps) {
  const { label, value } = rest
  const isUnknown = value === null
  return (
    <ProgressRoot
      {...rest}
      draw={({ share, words }) =>
        bare ? (
          <Bar look="rail" shape="ring" to={share} unknown={isUnknown} />
        ) : (
          <Group axis="column" gap="gap" align="center">
            <Bar
              look="rail"
              shape="ring"
              height="header"
              to={share}
              unknown={isUnknown}
              value={
                <Text kind="label" numeric>
                  {words}
                </Text>
              }
            />
            <Text quiet>{label}</Text>
          </Group>
        )
      }
    />
  )
}
