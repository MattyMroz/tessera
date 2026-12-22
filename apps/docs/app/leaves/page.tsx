import type { Metadata } from 'next'
import { Workspace } from '../../site/leaves/workspace'

export const metadata: Metadata = { title: 'Leaves' }

export default function Page() {
  return <Workspace />
}
