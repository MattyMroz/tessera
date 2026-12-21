'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Skeleton, SkeletonBlock, SkeletonCircle, SkeletonText } from '@mattymroz/tessera/skeleton'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const NOTE = 'The sound effects on page 12 are still in Japanese. I will redraw them tonight and send the chapter to proofreading.'

export function Preview() {
  return [true, false].map((loading) => (
    <div key={String(loading)} className="w-full max-w-64">
      <Card>
        <Skeleton loading={loading}>
          <div className="flex flex-col gap-group">
            <div className="flex items-center gap-group">
              <SkeletonCircle>
                <Avatar size="xl" alt="">
                  AL
                </Avatar>
              </SkeletonCircle>
              <div className="flex flex-col">
                <Text variant="label">
                  <SkeletonText>Ada Lovelace</SkeletonText>
                </Text>
                <Text variant="description">
                  <SkeletonText>Yesterday at 18:40</SkeletonText>
                </Text>
              </div>
            </div>
            <Text as="p">
              <SkeletonText>{NOTE}</SkeletonText>
            </Text>
          </div>
        </Skeleton>
      </Card>
    </div>
  ))
}

export function Sweep() {
  return (
    <Skeleton loading>
      <div className="flex w-56 flex-col gap-group">
        <SkeletonCircle size="xl" />
        <Text as="p">
          <SkeletonText lines={3} />
        </Text>
      </div>
    </Skeleton>
  )
}

export function Pulse() {
  return (
    <Skeleton loading variant="pulse">
      <div className="flex w-56 flex-col gap-group">
        <SkeletonCircle size="xl" />
        <Text as="p">
          <SkeletonText lines={3} />
        </Text>
      </div>
    </Skeleton>
  )
}

export function Load() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="w-full max-w-72">
      <Card>
        <div className="flex flex-col gap-card">
          <Skeleton loading={loading}>
            <div className="flex flex-col gap-group">
              <div className="flex items-center gap-group">
                <SkeletonCircle>
                  <Avatar size="xl" alt="">
                    AL
                  </Avatar>
                </SkeletonCircle>
                <div className="flex flex-col">
                  <Text variant="label">
                    <SkeletonText>Ada Lovelace</SkeletonText>
                  </Text>
                  <Text variant="description">
                    <SkeletonText>Yesterday at 18:40</SkeletonText>
                  </Text>
                </div>
              </div>
              <Text as="p">
                <SkeletonText>{NOTE}</SkeletonText>
              </Text>
            </div>
          </Skeleton>
          <div className="flex gap-inset">
            <Button variant="solid" disabled={!loading} onClick={() => setLoading(false)}>
              Load
            </Button>
            <Button disabled={loading} onClick={() => setLoading(true)}>
              Start again
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export function Pages() {
  return (
    <div className="w-full max-w-80">
      <Skeleton loading>
        <div className="grid grid-cols-3 gap-group">
          {['Cover', 'Page 1', 'Page 2'].map((page) => (
            <div key={page} className="flex flex-col gap-inset">
              <div className="h-32">
                <SkeletonBlock />
              </div>
              <Text variant="description">
                <SkeletonText>{page}</SkeletonText>
              </Text>
            </div>
          ))}
        </div>
      </Skeleton>
    </div>
  )
}
