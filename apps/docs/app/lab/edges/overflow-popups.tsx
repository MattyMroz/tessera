import { AlertDialog, AlertDialogTrigger } from '@mattymroz/tessera/alert-dialog'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogDescription,
  DialogDismiss,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@mattymroz/tessera/dialog'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@mattymroz/tessera/menu'
import {
  Popover,
  PopoverActions,
  PopoverClose,
  PopoverDescription,
  PopoverDismiss,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@mattymroz/tessera/popover'
import { Text } from '@mattymroz/tessera/text'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import { ADDRESS, HASH, NUMBER, PATH, TALL, TEXTS, WORD } from './overflow-texts'

function Words() {
  return (
    <>
      {[PATH, HASH, WORD, NUMBER].map((text) => (
        <Text key={text} as="p" variant="description">
          {text}
        </Text>
      ))}
    </>
  )
}

export function Popups() {
  return (
    <div className="flex flex-wrap items-center gap-inset">
      <Menu>
        <MenuTrigger variant="outline" data-overflow-open="">
          Long menu
        </MenuTrigger>
        <MenuContent>
          {TEXTS.map(([kind, text]) => (
            <MenuItem key={kind} trail={kind}>
              {text}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
      <Popover>
        <PopoverTrigger variant="outline" data-overflow-open="">
          Long popover
        </PopoverTrigger>
        <PopoverPopup>
          <PopoverTitle>{ADDRESS}</PopoverTitle>
          <PopoverDescription>{PATH}</PopoverDescription>
          <Words />
          <PopoverActions>
            <PopoverClose>{HASH}</PopoverClose>
            <PopoverClose variant="solid">{WORD}</PopoverClose>
          </PopoverActions>
          <PopoverDismiss aria-label="Close" />
        </PopoverPopup>
      </Popover>
      <Dialog>
        <DialogTrigger variant="outline" data-overflow-open="">
          Long dialog
        </DialogTrigger>
        <DialogPopup>
          <DialogTitle>{ADDRESS}</DialogTitle>
          <DialogDescription>{PATH}</DialogDescription>
          <Words />
          <DialogActions>
            <DialogClose>{HASH}</DialogClose>
            <DialogClose variant="solid">{WORD}</DialogClose>
          </DialogActions>
          <DialogDismiss aria-label="Close" />
        </DialogPopup>
      </Dialog>
      <AlertDialog>
        <AlertDialogTrigger variant="outline" data-overflow-open="">
          Long alert dialog
        </AlertDialogTrigger>
        <DialogPopup>
          <DialogTitle>{ADDRESS}</DialogTitle>
          <DialogDescription>{PATH}</DialogDescription>
          <Words />
          <DialogActions>
            <DialogClose>{HASH}</DialogClose>
            <DialogClose variant="solid">{WORD}</DialogClose>
          </DialogActions>
        </DialogPopup>
      </AlertDialog>
      <Tooltip content={ADDRESS}>
        <Button variant="outline" data-overflow-open="hover">
          Long tooltip
        </Button>
      </Tooltip>
      <Dialog>
        <DialogTrigger variant="outline" data-overflow-open="">
          Nested
        </DialogTrigger>
        <DialogPopup>
          <DialogTitle>{WORD}</DialogTitle>
          <Card>
            <CardHeader level={3} title={ADDRESS} action={<Button variant="soft">{HASH}</Button>} />
            <Field>
              <FieldLabel>{PATH}</FieldLabel>
              <Input defaultValue={PATH} />
            </Field>
            <CardActions>
              <Button>{NUMBER}</Button>
              <Button variant="solid">{WORD}</Button>
            </CardActions>
          </Card>
          <DialogActions>
            <DialogClose variant="solid">{ADDRESS}</DialogClose>
          </DialogActions>
        </DialogPopup>
      </Dialog>
      <Dialog>
        <DialogTrigger variant="outline" data-overflow-open="" data-overflow-tall="">
          Tall dialog
        </DialogTrigger>
        <DialogPopup>
          <DialogTitle>Tall dialog</DialogTitle>
          <DialogDescription>{TALL}</DialogDescription>
          <DialogActions>
            <DialogClose variant="solid">Done</DialogClose>
          </DialogActions>
        </DialogPopup>
      </Dialog>
      <Popover>
        <PopoverTrigger variant="outline" data-overflow-open="" data-overflow-tall="">
          Tall popover
        </PopoverTrigger>
        <PopoverPopup>
          <PopoverTitle>Tall popover</PopoverTitle>
          <PopoverDescription>{TALL}</PopoverDescription>
        </PopoverPopup>
      </Popover>
    </div>
  )
}
