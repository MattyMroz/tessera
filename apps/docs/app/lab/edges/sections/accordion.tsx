'use client'

import { Accordion, AccordionItem } from '@mattymroz/tessera/accordion'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import FileText from 'lucide-react/icons/file-text'
import { Edge, LONG } from '../edge'

const ADDRESS = 'https://example.com/volumes/12/chapters/0012/pages/0003/bubbles?language=pl-PL'
const CHAPTERS = Array.from({ length: 12 }, (_, index) => `Chapter ${index + 1}`)

export function AccordionEdge() {
  return (
    <Edge data-edge-component="accordion" title="Accordion">
      <div className="w-full">
        <Accordion level={3} size="xs" defaultValue={['A']}>
          <AccordionItem value="A" title="A">
            A
          </AccordionItem>
          <AccordionItem value="B" title="B" disabled>
            B
          </AccordionItem>
        </Accordion>
      </div>
      <div className="w-full">
        <Accordion level={3} size="xl" variant="card" multiple defaultValue={['long', 'address', 'empty']}>
          <AccordionItem value="long" title={LONG} icon={<FileText />} trail={<Badge size="sm">1,024</Badge>}>
            {LONG}
          </AccordionItem>
          <AccordionItem value="address" title={ADDRESS}>
            {ADDRESS}
          </AccordionItem>
          <AccordionItem value="empty" title="Empty">
            {null}
          </AccordionItem>
          <AccordionItem value="closed" title={LONG} icon={<FileText />} disabled>
            {LONG}
          </AccordionItem>
        </Accordion>
      </div>
      <div className="w-full">
        <Accordion level={3} variant="lines" defaultValue={['controls']}>
          <AccordionItem value="controls" title="Controls inside">
            <div className="flex flex-col items-start gap-group">
              <Checkbox>{LONG}</Checkbox>
              <Button variant="soft">{LONG}</Button>
            </div>
          </AccordionItem>
          {CHAPTERS.map((chapter) => (
            <AccordionItem key={chapter} value={chapter} title={chapter}>
              {chapter}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Edge>
  )
}
