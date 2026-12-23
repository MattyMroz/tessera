'use client'

import { useDirection } from '@base-ui/react/direction-provider'
import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import type { ReactNode } from 'react'
import { Group } from '../../blocks/group/group'
import { Button } from '../button/button'
import type { Turn } from './calendar-turns'

type CalendarHeadProps = {
  readonly title: string
  readonly isFar: boolean
  readonly isOff: boolean
  readonly back: Turn
  readonly ahead: Turn
  readonly onZoom: () => void
}

type TurnButtonProps = Turn & { readonly icon: ReactNode; readonly isAllOff: boolean }

export function CalendarHead({ title, isFar, isOff, back, ahead, onZoom }: CalendarHeadProps) {
  const [Back, Ahead] = useDirection() === 'rtl' ? [ChevronRight, ChevronLeft] : [ChevronLeft, ChevronRight]
  return (
    <Group columns={['hug', 'fill', 'hug']} gap="seam">
      <TurnButton {...back} icon={<Back />} isAllOff={isOff} />
      <Button variant="ghost" aria-expanded={isFar} disabled={isOff} onClick={onZoom}>
        <span aria-live="polite">{title}</span>
      </Button>
      <TurnButton {...ahead} icon={<Ahead />} isAllOff={isOff} />
    </Group>
  )
}

function TurnButton({ title, icon, isOff, isAllOff, onTurn }: TurnButtonProps) {
  return <Button variant="ghost" label={title} icon={icon} disabled={isAllOff} aria-disabled={isOff ? true : undefined} onClick={() => !isOff && onTurn()} />
}
