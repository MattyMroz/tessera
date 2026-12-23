'use client'

import { Toast as BaseToast, type ToastObject } from '@base-ui/react/toast'
import X from 'lucide-react/icons/x'
import { useLayoutEffect, useState } from 'react'
import { readPillar } from '../../behavior/pillar'
import { flag, isFilled } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Layer, standInStack } from '../../blocks/layer/layer'
import { Mark } from '../../blocks/mark/mark'
import { ring } from '../../blocks/ring/ring'
import { Row, Rows } from '../../blocks/row/row'
import { Surface } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { SIGNS } from '../alert/signs'
import { Button } from '../button/button'
import { placeToasts } from './place-toasts'
import { holdStack, toasts, type ToastAction, type ToastProps } from './toast-manager'

type ToastCardProps = { readonly toast: ToastObject<ToastProps>; readonly index: number; readonly offset: number }

type ToastControlsProps = { readonly id: string; readonly action: ToastAction | undefined; readonly closeLabel: string }

const MOST_LINES = 2
const URGENT = { role: 'alert', 'aria-modal': undefined } as const

export function ToastStack({ label }: { readonly label: string | undefined }) {
  useLayoutEffect(holdStack, [])
  return (
    <BaseToast.Provider toastManager={toasts} limit={Infinity}>
      <BaseToast.Portal>
        <BaseToast.Viewport
          aria-label={label}
          render={(props, { expanded }) => <Layer {...props} place="corner" side="bottom" align="end" stack data-open={flag(expanded)} />}
        >
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  )
}

function ToastList() {
  const { toasts: shown } = BaseToast.useToastManager<ToastProps>()
  const places = placeToasts(shown)
  return shown.map((toast, order) => <ToastCard key={toast.id} toast={toast} index={places[order]?.index ?? 0} offset={places[order]?.offset ?? 0} />)
}

function ToastCard({ toast, index, offset }: ToastCardProps) {
  const [seen] = useState(() => readPillar(document.documentElement, '--ts-layout-seen'))
  const { id, data } = toast
  if (!data) return null
  return (
    <BaseToast.Root
      {...(data.tone === 'danger' && URGENT)}
      {...ring('around')}
      toast={toast}
      swipeDirection={['down', 'left', 'right']}
      inert={index >= seen}
      {...standInStack(index, offset)}
      render={(props, { swipeDirection }) => <div {...props} data-side={swipeDirection === 'down' ? undefined : swipeDirection} />}
    >
      <BaseToast.Content render={<Surface level="popup" width="narrow" inset="inset" />}>
        <Group columns={['fill', 'hug']} gap="inset">
          <Rows>
            <Row
              lines="many"
              icon={[data.busy, data.icon, data.tone].some(Boolean) && <ToastSign {...data} />}
              description={isFilled(data.description) && <BaseToast.Description render={<Text kind="caption" quiet lines={MOST_LINES} />} />}
            >
              <span>
                <BaseToast.Title render={<Text kind="label" lines={MOST_LINES} />} />
              </span>
            </Row>
          </Rows>
          <ToastControls id={id} action={data.action} closeLabel={data.closeLabel} />
        </Group>
      </BaseToast.Content>
    </BaseToast.Root>
  )
}

function ToastSign({ busy, icon, tone }: ToastProps) {
  if (busy) return <Mark look="spinner" quiet aria-hidden="true" />
  const Sign = tone && SIGNS[tone]
  return (
    <Mark look="icon" tone={tone} aria-hidden="true">
      {icon ?? (Sign && <Sign />)}
    </Mark>
  )
}

function ToastControls({ id, action, closeLabel }: ToastControlsProps) {
  const { close } = BaseToast.useToastManager()
  const act = (): void => {
    action?.onSelect()
    close(id)
  }
  return (
    <Group>
      {action && (
        <Button variant="ghost" onClick={act}>
          {action.title}
        </Button>
      )}
      <BaseToast.Close aria-hidden={undefined} render={<Button variant="ghost" icon={<X />} label={closeLabel} />} />
    </Group>
  )
}
