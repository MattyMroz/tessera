'use client'

import X from 'lucide-react/icons/x'
import { useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react'
import { focusWhatIsLeft, listAround } from '../../behavior/return-focus'
import { Box } from '../../blocks/box/box'
import { BARE, flag, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Surface } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { Button } from '../button/button'

type SelectionBarOwn = {
  readonly label: string
  readonly count: number
  readonly countLabel: (count: number) => string
  readonly closeLabel: string
  readonly onClose: () => void
  readonly children?: ReactNode
}

export type SelectionBarProps = NativeProps<'div', SelectionBarOwn>

export function SelectionBar({ label, count, countLabel, closeLabel, onClose, children, ...rest }: SelectionBarProps) {
  const [last, setLast] = useState(count)
  if (count > 0 && count !== last) setLast(count)
  const isAway = count === 0
  const bar = useRef<HTMLDivElement>(null)
  const before = useRef<readonly Element[]>([])
  const remember = ({ currentTarget, relatedTarget }: FocusEvent<HTMLDivElement>): void => {
    if (relatedTarget instanceof Element && !currentTarget.contains(relatedTarget)) before.current = listAround(relatedTarget)
  }
  const answer = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key !== 'Escape' || !(event.target instanceof Node && event.currentTarget.contains(event.target))) return
    event.stopPropagation()
    onClose()
  }
  useLayoutEffect(() => {
    if (isAway && bar.current?.contains(document.activeElement)) focusWhatIsLeft(before.current, bar.current)
  }, [isAway])
  return (
    <Layer place="sticky" side="bottom" align="center" data-ending-style={flag(isAway)}>
      <div ref={bar} {...LAYER_CONTENT} inert={isAway} onFocus={remember} onKeyDown={answer} data-ending-style={flag(isAway)}>
        <Surface aria-label={label} {...rest} {...BARE} role="group" level="popup" inset="inset">
          <Group columns={['fill', 'hug']} gap="inset" below="side">
            <Group gap="seam">
              <Box look="ghost" lines="many">
                <Text quiet numeric>
                  {countLabel(isAway ? last : count)}
                </Text>
              </Box>
              {children}
            </Group>
            <Button variant="ghost" icon={<X />} label={closeLabel} onClick={onClose} />
          </Group>
        </Surface>
      </div>
      <Text spoken aria-live="polite">
        {!isAway && countLabel(count)}
      </Text>
    </Layer>
  )
}
