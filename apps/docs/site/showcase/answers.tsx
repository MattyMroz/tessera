import { Accordion, AccordionItem } from '@mattymroz/tessera/accordion'
import { Card, CardHeader } from '@mattymroz/tessera/card'

export function Answers() {
  return (
    <Card>
      <CardHeader level={3} title="Questions" />
      <Accordion level={4} defaultValue={['colors']}>
        <AccordionItem value="colors" title="Can I bring my own colors?">
          Yes. One choice changes the accent everywhere, in the light and in the dark mode.
        </AccordionItem>
        <AccordionItem value="keyboard" title="Does it work without a mouse?">
          Every element has its keys. They are listed on its page.
        </AccordionItem>
        <AccordionItem value="motion" title="Can the motion be turned off?">
          Yes, for the whole app, for one part or by the system setting.
        </AccordionItem>
      </Accordion>
    </Card>
  )
}
