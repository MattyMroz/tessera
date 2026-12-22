'use client'

import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import { createContext, use, useId, useState, type ReactElement, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { TITLE_LINE_SIZE } from '../../parts/popup-slots'
import { copyScope } from '../../parts/scope'
import { SlotHost, usePart } from '../../parts/slot'
import { createMenuFlight, usePopupFlight, type PopupFlight } from '../../sliding/popup-flight'
import { ARROW_ROOM, ARROW_SHAPE, ARROW_VIEW, PREVIEW_CLOSE_DELAY, PREVIEW_OPEN_DELAY } from './preview-card-rules'

// ── Types ─────────────────────────────────────────────────────────────────────

export const PREVIEW_CARD_SIDES = ['bottom', 'top', 'right', 'left'] as const

export type PreviewCardSide = (typeof PREVIEW_CARD_SIDES)[number]

type Look = { readonly side?: PreviewCardSide; readonly arrow?: boolean }

export type PreviewCardProps = Look & { readonly content: ReactNode; readonly children: ReactElement<{ readonly id?: string }> }

export type PreviewCardGroupProps = Look & { readonly children: ReactNode }

export type PreviewCardMediaProps = { readonly src: string; readonly srcSet?: string; readonly sizes?: string }

export type PreviewCardHeaderProps = { readonly title: ReactNode; readonly description?: ReactNode; readonly avatar?: ReactNode }

type Preview = { readonly trigger: string; readonly content: ReactNode }

type Group = { readonly handle: BasePreviewCard.Handle<Preview>; readonly flight: PopupFlight<HTMLElement> }

type SurfaceProps = Look & { readonly flight: PopupFlight<HTMLElement>; readonly preview: Preview }

const HOST = 'PreviewCard'
const GroupContext = createContext<Group | null>(null)

// ── Cards ─────────────────────────────────────────────────────────────────────

function createGroup(): Group {
  return { handle: BasePreviewCard.createHandle<Preview>(), flight: createMenuFlight() }
}

function Surface({ flight, side, arrow, preview }: SurfaceProps) {
  const { trigger, content } = preview
  const { positioner, popup } = usePopupFlight(flight, trigger)
  const copyAxes = (element: HTMLElement | null) => {
    const source = element?.ownerDocument.getElementById(trigger)
    if (element && source) copyScope(source, element)
  }
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner ref={positioner} side={side ?? 'bottom'} arrowPadding={ARROW_ROOM} data-recipe="preview-card" data-arrow={(arrow ?? true) ? '' : undefined}>
        <BasePreviewCard.Popup ref={composeRefs(popup, copyAxes)} data-component="preview-card" data-slot="popup">
          <div key={trigger} data-slot="card" data-recipe="surface" data-level="overlay" data-surface="" data-inset="card-small" data-material="solid">
            <SlotHost value={HOST}>{content}</SlotHost>
          </div>
          {(arrow ?? true) && (
            <BasePreviewCard.Arrow data-slot="arrow">
              <svg viewBox={ARROW_VIEW} fill="currentColor" aria-hidden="true" focusable="false">
                <path data-slot="tip" d={ARROW_SHAPE} />
              </svg>
            </BasePreviewCard.Arrow>
          )}
        </BasePreviewCard.Popup>
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  )
}

function Root({ group, ...look }: Look & { readonly group: Group }) {
  return (
    <BasePreviewCard.Root handle={group.handle}>
      {({ payload }) => payload !== undefined && <Surface {...look} flight={group.flight} preview={payload} />}
    </BasePreviewCard.Root>
  )
}

export function PreviewCard({ content, side, arrow, children }: PreviewCardProps) {
  const around = use(GroupContext)
  const [own] = useState(createGroup)
  const ownId = useId()
  const id = children.props.id ?? ownId
  const trigger = (
    <BasePreviewCard.Trigger
      id={id}
      handle={(around ?? own).handle}
      payload={{ trigger: id, content }}
      delay={PREVIEW_OPEN_DELAY}
      closeDelay={PREVIEW_CLOSE_DELAY}
      render={children}
      data-tooltip-trigger=""
    />
  )
  if (around) return trigger
  return (
    <>
      {trigger}
      <Root group={own} {...(side && { side })} {...(arrow !== undefined && { arrow })} />
    </>
  )
}

export function PreviewCardGroup({ side, arrow, children }: PreviewCardGroupProps) {
  const [group] = useState(createGroup)
  return (
    <GroupContext value={group}>
      {children}
      <Root group={group} {...(side && { side })} {...(arrow !== undefined && { arrow })} />
    </GroupContext>
  )
}

// ── Parts ─────────────────────────────────────────────────────────────────────

export function PreviewCardMedia(props: PreviewCardMediaProps) {
  usePart(HOST, 'PreviewCardMedia')
  return (
    <div data-slot="media">
      <img {...props} alt="" decoding="async" draggable={false} data-slot="picture" />
    </div>
  )
}

export function PreviewCardHeader({ title, description, avatar }: PreviewCardHeaderProps) {
  usePart(HOST, 'PreviewCardHeader')
  return (
    <div data-slot="intro">
      <SlotHost value={null}>
        {avatar != null && <div data-slot="avatar">{avatar}</div>}
        <div data-slot="lines">
          <div data-recipe="text" data-variant="title" data-slot="title" data-size={TITLE_LINE_SIZE}>
            {title}
          </div>
          {description != null && (
            <div data-recipe="text" data-variant="description" data-slot="description">
              {description}
            </div>
          )}
        </div>
      </SlotHost>
    </div>
  )
}
