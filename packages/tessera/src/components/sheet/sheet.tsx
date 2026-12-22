'use client'

import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import X from 'lucide-react/icons/x'
import { createContext, type SyntheticEvent } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { POPUP_SLOTS, TITLE_LINE_SIZE, type PopupActionsProps, type PopupDismissProps } from '../../parts/popup-slots'
import { SlotHost, useHost, usePart, useSlotOrder } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { Button, type ButtonProps } from '../button/button'
import { ScrollArea, type ScrollAreaProps } from '../scroll-area/scroll-area'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SHEET_SIDES = ['right', 'left', 'bottom'] as const

export type SheetSide = (typeof SHEET_SIDES)[number]

export const SHEET_VARIANTS = ['island', 'edge'] as const

export type SheetVariant = (typeof SHEET_VARIANTS)[number]

export type SheetProps = Pick<
  BaseDrawer.Root.Props,
  'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete' | 'modal' | 'disablePointerDismissal' | 'actionsRef' | 'children'
> & { readonly side?: SheetSide }

export type SheetPopupProps = Unstyled<BaseDrawer.Popup.Props> & {
  readonly variant?: SheetVariant
  readonly handle?: boolean
}

export type SheetBodyProps = Omit<ScrollAreaProps, 'orientation' | 'maxHeight'>

export type SheetActionsProps = PopupActionsProps

export type SheetDismissProps = PopupDismissProps

type Host = { readonly side: SheetSide; readonly modal: boolean }

const HOST = 'SheetPopup'
const SWIPES = { right: 'right', left: 'left', bottom: 'down' } as const satisfies Record<SheetSide, BaseDrawer.Root.Props['swipeDirection']>
const OWN_DRAG = "[data-slot='lane'], [role='slider']"
const SheetContext = createContext<Host | null>(null)

// ── Sheet ─────────────────────────────────────────────────────────────────────

export function Sheet({ side: wanted, modal: wantedModal, disablePointerDismissal, ...props }: SheetProps) {
  const side = wanted ?? 'right'
  const modal = wantedModal ?? true
  return (
    <SheetContext value={{ side, modal: modal === true }}>
      <BaseDrawer.Root {...props} modal={modal} swipeDirection={SWIPES[side]} disablePointerDismissal={disablePointerDismissal ?? modal !== true} />
    </SheetContext>
  )
}

export function SheetTrigger(props: ButtonProps) {
  return <BaseDrawer.Trigger render={<Button {...props} />} />
}

function keepOwnDrag(event: SyntheticEvent): void {
  if (event.target instanceof Element && event.target.closest(OWN_DRAG)) event.stopPropagation()
}

export function SheetPopup({ variant, handle, ref, children, onPointerDown, onTouchStart, ...props }: SheetPopupProps) {
  const { side, modal } = useHost(SheetContext, 'Sheet', HOST)
  const slots = useSlotOrder(HOST, POPUP_SLOTS)
  return (
    <BaseDrawer.Portal>
      {modal && <BaseDrawer.Backdrop data-recipe="surface" data-variant="backdrop" data-sheet="" />}
      <BaseDrawer.Viewport data-component="sheet" data-recipe="sheet" data-variant={variant ?? 'island'} data-side={side} data-modal={modal ? '' : undefined}>
        <BaseDrawer.Popup
          {...props}
          ref={composeRefs(ref, slots)}
          onPointerDown={(event) => {
            onPointerDown?.(event)
            keepOwnDrag(event)
          }}
          onTouchStart={(event) => {
            onTouchStart?.(event)
            keepOwnDrag(event)
          }}
          data-slot="panel"
          data-handle={(handle ?? side === 'bottom') ? '' : undefined}
          data-recipe="surface"
          data-level="modal"
          data-surface=""
          data-inset="dialog"
        >
          <SlotHost value={HOST}>{children}</SlotHost>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  )
}

// ── Parts ─────────────────────────────────────────────────────────────────────

export function SheetTitle({ children, ...props }: Unstyled<BaseDrawer.Title.Props>) {
  usePart(HOST, 'SheetTitle')
  return (
    <BaseDrawer.Title {...props} data-recipe="text" data-variant="title" data-slot="title" data-size={TITLE_LINE_SIZE}>
      <SlotHost value={null}>{children}</SlotHost>
    </BaseDrawer.Title>
  )
}

export function SheetDescription({ children, ...props }: Unstyled<BaseDrawer.Description.Props>) {
  usePart(HOST, 'SheetDescription')
  return (
    <BaseDrawer.Description {...props} data-recipe="text" data-variant="description" data-slot="description">
      <SlotHost value={null}>{children}</SlotHost>
    </BaseDrawer.Description>
  )
}

export function SheetBody({ children, ...props }: SheetBodyProps) {
  usePart(HOST, 'SheetBody')
  return (
    <BaseDrawer.Content
      render={
        <ScrollArea {...props}>
          <SlotHost value={null}>{children}</SlotHost>
        </ScrollArea>
      }
    />
  )
}

export function SheetActions({ children, ...props }: SheetActionsProps) {
  usePart(HOST, 'SheetActions')
  return (
    <div {...props} data-slot="actions">
      <SlotHost value={null}>{children}</SlotHost>
    </div>
  )
}

export function SheetClose(props: ButtonProps) {
  return <BaseDrawer.Close render={<Button {...props} />} />
}

export function SheetDismiss(props: SheetDismissProps) {
  usePart(HOST, 'SheetDismiss')
  return <BaseDrawer.Close render={<Button {...props} size={TITLE_LINE_SIZE} icon={<X />} data-slot="close" />} />
}
