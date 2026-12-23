'use client'

import { Avatar as BaseAvatar, type ImageLoadingStatus } from '@base-ui/react/avatar'
import ImageOff from 'lucide-react/icons/image-off'
import { useId, useState, type ReactNode } from 'react'
import { readBusyTimes, useBusySign } from '../../behavior/busy'
import { BARE, flag, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Mark } from '../../blocks/mark/mark'
import { Media, type MediaProps } from '../../blocks/media/media'
import { Text } from '../../blocks/text/text'

type PictureOwn = {
  readonly src: string | undefined
  readonly alt: string
  readonly ratio: number
  readonly fit?: MediaProps['fit']
  readonly caption?: ReactNode
  readonly children?: undefined
}

export type PictureProps = Omit<NativeProps<'img', PictureOwn>, 'width' | 'height'>

export function Picture({ src, alt, ratio, fit, caption, ...rest }: PictureProps) {
  const captionId = useId()
  const [status, setStatus] = useState<ImageLoadingStatus>('idle')
  const isWaiting = src === undefined || status === 'loading'
  const hasLight = useBusySign(isWaiting, () => ({ ...readBusyTimes(), stay: 0 }))
  const place = (
    <BaseAvatar.Root
      render={
        <Media
          as="div"
          ratio={ratio}
          fit={fit}
          waiting={isWaiting}
          data-starting-style={flag(isWaiting && !hasLight)}
          photo={
            src !== undefined && <BaseAvatar.Image {...rest} {...BARE} src={src} alt={alt} aria-hidden={false} keepMounted onLoadingStatusChange={setStatus} />
          }
          fallback={
            status === 'error' && (
              <Mark look="icon" quiet>
                <ImageOff />
              </Mark>
            )
          }
        />
      }
    />
  )
  if (!isFilled(caption)) return place
  return (
    <Group role="figure" aria-labelledby={captionId} axis="column" gap="gap">
      {place}
      <Text id={captionId} as="p" kind="caption" quiet>
        {caption}
      </Text>
    </Group>
  )
}
