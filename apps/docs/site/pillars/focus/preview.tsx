'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { Stage } from '../stage'
import { Ringed } from './ringed'

type Ring = (control: ReactNode, corner?: '--ts-shape-track' | '--ts-shape-box') => ReactNode

const bare: Ring = (control) => <div className="flex w-max">{control}</div>

const ringed: Ring = (control, corner) => <Ringed {...(corner && { corner })}>{control}</Ringed>

function Controls({ name, ring }: { readonly name: string; readonly ring: Ring }) {
  return (
    <>
      {ring(<Button variant="solid">Save</Button>)}
      {ring(<Button variant="soft">Cancel</Button>)}
      {ring(<Switch defaultChecked aria-label={`Live, ${name}`} />, '--ts-shape-track')}
      {ring(<Checkbox defaultChecked aria-label={`Done, ${name}`} />, '--ts-shape-box')}
    </>
  )
}

function Column({ title, text, children }: { readonly title: string; readonly text: string; readonly children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-6">
      <div className="flex flex-col">
        <Text variant="label">{title}</Text>
        <Text variant="description">{text}</Text>
      </div>
      {children}
    </div>
  )
}

export function FocusPreview() {
  return (
    <Stage height="large">
      <div className="@container w-full max-w-140 py-group">
        <div className="grid grid-cols-2 gap-6 @md:gap-16">
          <Column title="With the mouse" text="Try it here">
            <Controls name="with the mouse" ring={bare} />
            <div className="w-full max-w-44">
              <Input aria-label="Name" placeholder="Name" />
            </div>
          </Column>
          <Column title="With the keyboard" text="Press Tab on the left">
            <div inert className="flex w-full flex-col items-start gap-6">
              <Controls name="with the keyboard" ring={ringed} />
              <div className="w-full max-w-44">
                <Ringed place="field">
                  <Input aria-label="Name, in focus" placeholder="Name" />
                </Ringed>
              </div>
            </div>
          </Column>
        </div>
      </div>
    </Stage>
  )
}
