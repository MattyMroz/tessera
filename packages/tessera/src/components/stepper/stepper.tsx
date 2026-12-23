'use client'

import Check from 'lucide-react/icons/check'
import { Bar } from '../../blocks/bar/bar'
import { BARE, flag, type NativeProps } from '../../blocks/cell/native'
import { Group, type GroupProps } from '../../blocks/group/group'
import { Mark } from '../../blocks/mark/mark'
import { Text } from '../../blocks/text/text'

export type StepperItem = { readonly title: string; readonly description?: string | undefined }

type StepperOwn = {
  readonly label: string
  readonly items: readonly StepperItem[]
  readonly value: number
  readonly axis?: GroupProps['axis']
  readonly doneLabel: string
  readonly children?: undefined
}

export type StepperProps = NativeProps<'div', StepperOwn>

type StepProps = Pick<StepperProps, 'axis' | 'value' | 'doneLabel'> & { readonly item: StepperItem; readonly place: number; readonly isLast: boolean }

export function Stepper({ label, items, value, axis, doneLabel, ...rest }: StepperProps) {
  const isRow = axis !== 'column'
  return (
    <Group
      {...rest}
      {...BARE}
      role="list"
      aria-label={label}
      axis={axis}
      gap="stack"
      columns={isRow ? items.length : undefined}
      below={isRow ? 'medium' : undefined}
    >
      {items.map((item, place) => (
        <Step key={item.title} item={item} place={place} axis={axis} value={value} doneLabel={doneLabel} isLast={place === items.length - 1} />
      ))}
    </Group>
  )
}

function Step({ item: { title, description }, place, axis, value, doneLabel, isLast }: StepProps) {
  const [isDone, isCurrent] = [place < value, place === value]
  const isAhead = !isDone && !isCurrent
  return (
    <Group role="listitem" aria-current={isCurrent ? 'step' : undefined} axis="column">
      <Group columns={['hug', 'fill']}>
        <Bar
          aria-hidden
          look="rail"
          shape="link"
          axis={axis}
          below={axis === 'column' ? undefined : 'medium'}
          to={isDone ? 1 : 0}
          parts={isLast ? 0 : undefined}
          value={
            <Mark look={isDone ? 'icon' : 'number'} frame="circle" height="inner" quiet={isAhead} data-chosen={flag(isCurrent)}>
              {isDone ? <Check /> : place + 1}
            </Mark>
          }
        />
        <Group axis="column" gap="seam" span={2}>
          <Text kind="label" quiet={isAhead}>
            {title}
            {isDone && <Text spoken>{` ${doneLabel}`}</Text>}
          </Text>
          {description !== undefined && (
            <Text kind="caption" quiet>
              {description}
            </Text>
          )}
        </Group>
      </Group>
    </Group>
  )
}
