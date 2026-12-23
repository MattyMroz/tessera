'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { createContext, useContext, useId, useRef, type ComponentPropsWithRef, type ReactElement, type ReactNode } from 'react'
import { useFormValue } from '../../behavior/form-reset'
import { useOff } from '../../behavior/off-scope'
import { BARE, flag, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Mark } from '../../blocks/mark/mark'
import { Message } from '../../blocks/message/message'
import { Surface } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { wrapWords } from '../../blocks/text/words'
import { PRESSED_MARK } from '../checkbox/choice'
import { ManyGroup, OneGroup, type ManyChoices, type OneChoice } from '../checkbox/choice-group'

type ChoiceCardWords = {
  readonly icon?: ReactNode
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly children?: ReactNode
}

type ChoiceCardOwn = ChoiceCardWords & {
  readonly value?: string | undefined
  readonly name?: string | undefined
  readonly checked?: boolean | undefined
  readonly defaultChecked?: boolean | undefined
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
  readonly disabled?: boolean | undefined
}

export type ChoiceCardProps = NativeProps<'span', ChoiceCardOwn>

type Cards = { readonly columns?: 'fit' | number | undefined }

export type ChoiceCardGroupProps<Value extends string = string> = Cards &
  ((NativeProps<'div', OneChoice<Value>> & { readonly many?: false | undefined }) | (NativeProps<'div', ManyChoices<Value>> & { readonly many: true }))

type FaceIds = { readonly title: string; readonly description: string; readonly children: string }

type FaceProps = ComponentPropsWithRef<'span'> & {
  readonly words: ChoiceCardWords
  readonly ids: FaceIds
  readonly isChosen: boolean
  readonly isOff: boolean
}

const ManyContext = createContext<boolean | undefined>(true)

export function ChoiceCard(props: ChoiceCardProps) {
  const { icon, title, description, children, value, checked, defaultChecked, onCheckedChange, disabled, ...rest } = props
  const isMany = useContext(ManyContext)
  const isOff = useOff(disabled)
  const field = useRef<HTMLInputElement>(null)
  const [isOn, turn] = useFormValue(field, checked, defaultChecked ?? false, onCheckedChange)
  const ids = { title: useId(), description: useId(), children: useId() }
  const words = { icon, title, description, children }
  const names = { 'aria-labelledby': ids.title, 'aria-describedby': describe(words, ids) }
  const draw = (face: ComponentPropsWithRef<'span'>, state: { readonly checked: boolean }): ReactElement => (
    <ChoiceFace {...face} words={words} ids={ids} isChosen={state.checked} isOff={isOff} />
  )
  if (!isMany) return <BaseRadio.Root {...rest} {...names} {...BARE} value={value ?? ''} disabled={isOff} render={draw} />
  return (
    <BaseCheckbox.Root
      {...rest}
      {...names}
      {...BARE}
      inputRef={field}
      value={value}
      checked={isOn}
      onCheckedChange={(next) => turn(next)}
      disabled={isOff}
      render={draw}
    />
  )
}

export function ChoiceCardGroup<Value extends string = string>({ columns, ...props }: ChoiceCardGroupProps<Value>) {
  const layout = { axis: columns === undefined ? 'column' : 'row', columns, gap: 'near' } as const
  if (props.many) {
    const { many, ...rest } = props
    return (
      <ManyContext value={many}>
        <ManyGroup {...rest} layout={layout} />
      </ManyContext>
    )
  }
  const { many, ...rest } = props
  return (
    <ManyContext value={many}>
      <OneGroup {...rest} layout={layout} />
    </ManyContext>
  )
}

function describe({ description, children }: ChoiceCardWords, ids: FaceIds): string | undefined {
  const parts = [isFilled(description) && ids.description, isFilled(children) && ids.children].filter(Boolean)
  return parts.length > 0 ? parts.join(' ') : undefined
}

function ChoiceFace({ words, ids, isChosen, isOff, ...rest }: FaceProps) {
  const { icon, title, description, children } = words
  return (
    <Surface
      {...PRESSED_MARK}
      {...rest}
      as="span"
      level="flat"
      cut={isChosen}
      corner={<Mark look="check" frame="circle" height="inner" data-chosen={flag(isChosen)} data-disabled={flag(isOff)} aria-hidden="true" />}
    >
      <Message
        icon={isFilled(icon) && <Mark look="icon">{icon}</Mark>}
        title={
          <Text as="p" id={ids.title} kind={isFilled(icon) ? 'label' : 'title'}>
            {title}
          </Text>
        }
        description={
          isFilled(description) && (
            <Text as="p" id={ids.description} quiet>
              {description}
            </Text>
          )
        }
      />
      {isFilled(children) && (
        <Group axis="column" id={ids.children}>
          {wrapWords(children)}
        </Group>
      )}
    </Surface>
  )
}
