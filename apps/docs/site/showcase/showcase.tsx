'use client'

import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { Answers } from './answers'
import { Chapters } from './chapters'
import { Controls } from './controls'
import { Drawing } from './drawing'
import { Editor } from './editor'
import { Library } from './library'
import { Overview } from './overview'
import { Shape } from './shape'
import { Team } from './team'
import { Upload } from './upload'
import { Workspace } from './workspace'

export function Showcase() {
  return (
    <div className="flex flex-col gap-card">
      <div className="flex flex-col items-center gap-inset pb-4 text-center">
        <Heading level={2} variant="screen-title">
          All of it is live
        </Heading>
        <Text as="p" variant="description">
          Drag, type and press. Change the colors and the corners in Appearance, at the top of the page.
        </Text>
      </div>
      <Editor />
      <Overview />
      <Workspace />
      <div className="grid grid-cols-1 items-start gap-card md:grid-cols-2 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-card">
          <Library />
          <Upload />
          <Answers />
        </div>
        <div className="flex min-w-0 flex-col gap-card">
          <Controls />
          <Team />
        </div>
        <div className="flex min-w-0 flex-col gap-card md:col-span-2 md:grid md:grid-cols-2 md:items-start xl:col-span-1 xl:flex xl:items-stretch">
          <Drawing />
          <Shape />
          <Chapters />
        </div>
      </div>
    </div>
  )
}
