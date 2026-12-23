'use client'

import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import { useState, type ReactElement, type ReactNode } from 'react'
import { useAnchor } from '../../behavior/anchor'
import { readPillar } from '../../behavior/pillar'
import { isFilled } from '../../blocks/cell/native'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Message } from '../../blocks/message/message'
import { Surface } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { wrapWords } from '../../blocks/text/words'

type PreviewCardWords = {
  readonly media?: ReactNode
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly children?: ReactNode
}

export type PreviewCardProps = PreviewCardWords & {
  readonly trigger: ReactElement
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
}

export function PreviewCard({ trigger, open, defaultOpen, onOpenChange, ...words }: PreviewCardProps) {
  const [wait, setWait] = useState<number>()
  const [stay, setStay] = useState<number>()
  const measure = (link: HTMLElement | null): void => {
    if (!link) return
    setWait(readPillar(link, '--ts-motion-preview-wait'))
    setStay(readPillar(link, '--ts-motion-tooltip-stay'))
  }
  return (
    <BasePreviewCard.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      <BasePreviewCard.Trigger ref={measure} delay={wait} closeDelay={stay} render={trigger} />
      <BasePreviewCard.Portal>
        <PreviewCardPopup {...words} />
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  )
}

function PreviewCardPopup({ media, title, description, children }: PreviewCardWords) {
  const place = useAnchor('below')
  return (
    <BasePreviewCard.Positioner {...place} render={<Layer place="anchor" />}>
      <BasePreviewCard.Popup {...LAYER_CONTENT}>
        <Surface level="popup" width="narrow" media={media}>
          <Message
            title={
              <Text as="p" kind="title">
                {title}
              </Text>
            }
            description={
              isFilled(description) && (
                <Text as="p" quiet>
                  {description}
                </Text>
              )
            }
          />
          {wrapWords(children)}
        </Surface>
      </BasePreviewCard.Popup>
    </BasePreviewCard.Positioner>
  )
}
