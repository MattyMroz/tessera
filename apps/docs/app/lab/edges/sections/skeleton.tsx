import { Button } from '@mattymroz/tessera/button'
import { Heading } from '@mattymroz/tessera/heading'
import { Skeleton, SkeletonBlock, SkeletonCircle, SkeletonText } from '@mattymroz/tessera/skeleton'
import { Text } from '@mattymroz/tessera/text'
import { Edge, LONG } from '../edge'

export function SkeletonEdge() {
  return (
    <Edge data-edge-component="skeleton" title="Skeleton">
      <Skeleton loading variant="pulse">
        <SkeletonCircle size="xs" />
      </Skeleton>
      <Skeleton loading>
        <Text>
          <SkeletonText>A</SkeletonText>
        </Text>
      </Skeleton>
      <div className="w-full">
        <Skeleton loading>
          <div className="flex items-center gap-group">
            <SkeletonCircle size="xl" />
            <div className="flex-1">
              <Text>
                <SkeletonText lines={4} />
              </Text>
            </div>
          </div>
        </Skeleton>
      </div>
      <div className="w-full">
        <Skeleton loading>
          <div className="flex flex-col gap-group">
            <Heading level={3}>
              <SkeletonText>{LONG}</SkeletonText>
            </Heading>
            <Text as="p">
              <SkeletonText>{LONG}</SkeletonText>
            </Text>
            <SkeletonBlock>
              <Button variant="soft">{LONG}</Button>
            </SkeletonBlock>
            <SkeletonBlock />
          </div>
        </Skeleton>
      </div>
      <Skeleton loading={false}>
        <SkeletonBlock>
          <Button variant="soft">{LONG}</Button>
        </SkeletonBlock>
      </Skeleton>
    </Edge>
  )
}
