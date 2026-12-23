'use client'

import { createContext, useContext, useImperativeHandle, type ReactNode, type Ref } from 'react'
import type { PlacedRow } from '../../behavior/long-list/place-rows'
import { useLongList, type LongList } from '../../behavior/long-list/use-long-list'
import { writeAxes } from '../cell/native'

export type RowsHandle = { readonly reveal: (index: number) => void }

type RowsProps = { readonly children: (index: number) => ReactNode }

type ViewRowsProps = RowsProps & { readonly ref?: Ref<RowsHandle> | undefined }

export const LongListContext = createContext<LongList | undefined>(undefined)

export function ViewRows(props: ViewRowsProps) {
  const list = useContext(LongListContext)
  if (!list) throw new Error('ViewRows stands in a View that knows its count')
  return <SeenRows {...props} list={list} />
}

function SeenRows({ ref, list, children }: ViewRowsProps & { readonly list: LongList }) {
  const { ruler, rows, rest, reveal } = useLongList(list)
  useImperativeHandle(ref, () => ({ reveal }))
  return (
    <>
      <span ref={ruler} data-part="ruler" aria-hidden="true" />
      {rows.map(({ index, room }) => (
        <SeenRow key={index} index={index} room={room}>
          {children}
        </SeenRow>
      ))}
      <Space room={rest} />
    </>
  )
}

function SeenRow({ index, room, children }: PlacedRow & RowsProps) {
  return (
    <>
      <Space room={room} />
      {children(index)}
    </>
  )
}

function Space({ room }: { readonly room: number }) {
  if (room < 1) return null
  return <span {...writeAxes({}, { count: `${room}px` })} data-part="space" aria-hidden="true" />
}
