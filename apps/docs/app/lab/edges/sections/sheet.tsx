import {
  Sheet,
  SheetActions,
  SheetBody,
  SheetClose,
  SheetDescription,
  SheetDismiss,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@mattymroz/tessera/sheet'
import { Text } from '@mattymroz/tessera/text'
import { Edge, LONG } from '../edge'
import { ADDRESS, TALL } from '../overflow-texts'

export function SheetEdge() {
  return (
    <Edge data-edge-component="sheet" title="Sheet">
      <Sheet>
        <SheetTrigger variant="outline">A</SheetTrigger>
        <SheetPopup>
          <SheetTitle>A</SheetTitle>
          <SheetActions>
            <SheetClose variant="solid">A</SheetClose>
          </SheetActions>
        </SheetPopup>
      </Sheet>
      <Sheet>
        <SheetTrigger variant="outline" data-edge-open="click">
          {LONG}
        </SheetTrigger>
        <SheetPopup>
          <SheetTitle>{LONG}</SheetTitle>
          <SheetDescription>{ADDRESS}</SheetDescription>
          <SheetBody aria-label="Long text">
            <Text as="p">{TALL}</Text>
          </SheetBody>
          <SheetActions>
            <SheetClose>Cancel</SheetClose>
            <SheetClose variant="solid">{LONG}</SheetClose>
          </SheetActions>
          <SheetDismiss aria-label="Close" />
        </SheetPopup>
      </Sheet>
      <Sheet side="left">
        <SheetTrigger variant="outline">Left edge</SheetTrigger>
        <SheetPopup variant="edge">
          <SheetTitle>Left edge</SheetTitle>
          <SheetBody aria-label="Long text at the left">
            <Text as="p">{TALL}</Text>
          </SheetBody>
          <SheetDismiss aria-label="Close" />
        </SheetPopup>
      </Sheet>
      <Sheet side="bottom">
        <SheetTrigger variant="outline">Bottom</SheetTrigger>
        <SheetPopup>
          <SheetTitle>Bottom</SheetTitle>
          <SheetDescription>{LONG}</SheetDescription>
          <SheetActions>
            <SheetClose variant="solid">Done</SheetClose>
          </SheetActions>
        </SheetPopup>
      </Sheet>
      <Sheet side="bottom">
        <SheetTrigger variant="outline">Tall bottom</SheetTrigger>
        <SheetPopup variant="edge">
          <SheetTitle>Tall bottom</SheetTitle>
          <SheetBody aria-label="Long text at the bottom">
            <Text as="p">{TALL}</Text>
          </SheetBody>
          <SheetActions>
            <SheetClose variant="solid">Done</SheetClose>
          </SheetActions>
        </SheetPopup>
      </Sheet>
      <Sheet modal={false}>
        <SheetTrigger variant="outline">Beside the page</SheetTrigger>
        <SheetPopup>
          <SheetTitle>Beside the page</SheetTitle>
          <SheetDescription>{LONG}</SheetDescription>
          <SheetDismiss aria-label="Close" />
        </SheetPopup>
      </Sheet>
    </Edge>
  )
}
