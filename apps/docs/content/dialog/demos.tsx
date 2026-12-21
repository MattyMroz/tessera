'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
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
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@mattymroz/tessera/menu'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import { Text } from '@mattymroz/tessera/text'
import { Textarea } from '@mattymroz/tessera/textarea'
import ChevronDown from 'lucide-react/icons/chevron-down'
import { useRef, useState } from 'react'

const LANGUAGES = { en: 'English', ja: 'Japanese', ko: 'Korean', pl: 'Polish' }
const MEMBERS = ['ada@example.com', 'grace@example.com', 'linus@example.com']
const TERMS = [
  'You keep every right to the pages you add. We store them only so that you and the people you invite can work on them.',
  'A project is private until you share it. Anyone who gets the link can read it, and only the people you invite can change it.',
  'We make a copy of every project once a day and keep it for thirty days. You can bring back any of these copies yourself.',
  'When you delete a project, it leaves the list at once and the copies are gone after thirty days. After that nobody can bring it back.',
  'We never use your pages to train a model and we never pass them to anyone who does.',
  'You can leave at any time. Export gives you every page and every text in open formats, without asking anyone.',
  'If we change these terms, you hear about it by email at least thirty days before the change.',
]

export function Preview() {
  return (
    <Dialog>
      <DialogTrigger variant="raised">New project</DialogTrigger>
      <DialogPopup>
        <DialogTitle>New project</DialogTitle>
        <DialogDescription>You can change all of this later in the settings.</DialogDescription>
        <div className="@container flex w-80 max-w-full flex-col gap-card">
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input placeholder="Winter" />
          </Field>
          <Field>
            <FieldLabel>Language</FieldLabel>
            <Select defaultValue="en">
              <SelectTrigger variant="soft" placeholder="Pick a language" labels={LANGUAGES} />
              <SelectContent>
                {Object.entries(LANGUAGES).map(([value, name]) => (
                  <SelectItem key={value} value={value}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel>Notes</FieldLabel>
            <FieldDescription>Only the team can read them.</FieldDescription>
            <Textarea placeholder="What should everyone know before they start?" />
          </Field>
        </div>
        <DialogActions>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="solid">Create</DialogClose>
        </DialogActions>
        <DialogDismiss aria-label="Close" />
      </DialogPopup>
    </Dialog>
  )
}

export function Actions() {
  return (
    <Dialog>
      <DialogTrigger variant="raised">Export</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Export 24 pages</DialogTitle>
        <DialogDescription>The file lands in your downloads as winter.pdf. It takes about a minute.</DialogDescription>
        <DialogActions>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="solid">Export</DialogClose>
        </DialogActions>
      </DialogPopup>
    </Dialog>
  )
}

export function Corner() {
  return (
    <Dialog>
      <DialogTrigger variant="raised">Export</DialogTrigger>
      <DialogPopup>
        <DialogTitle>24 pages exported</DialogTitle>
        <DialogDescription>The file is in your downloads as winter.pdf. It takes 18 MB.</DialogDescription>
        <DialogDismiss aria-label="Close" />
      </DialogPopup>
    </Dialog>
  )
}

export function Both() {
  return (
    <Dialog>
      <DialogTrigger variant="raised">Export</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Export 24 pages</DialogTitle>
        <DialogDescription>The file lands in your downloads as winter.pdf. It takes about a minute.</DialogDescription>
        <DialogActions>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="solid">Export</DialogClose>
        </DialogActions>
        <DialogDismiss aria-label="Close" />
      </DialogPopup>
    </Dialog>
  )
}

export function Invite() {
  const [open, setOpen] = useState(false)
  const email = useRef<{ validate: () => void }>(null)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger variant="solid">Invite</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Invite to the project</DialogTitle>
        <DialogDescription>They get a link by email and can start at once.</DialogDescription>
        <form
          id="invite"
          noValidate
          className="@container flex w-80 max-w-full flex-col gap-card"
          onSubmit={(event) => {
            event.preventDefault()
            email.current?.validate()
            if (event.currentTarget.checkValidity()) setOpen(false)
          }}
        >
          <Field name="email" actionsRef={email}>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required placeholder="name@example.com" />
            <FieldError />
          </Field>
          <Checkbox defaultChecked>They can change the pages</Checkbox>
        </form>
        <DialogActions>
          <DialogClose>Cancel</DialogClose>
          <Button variant="solid" type="submit" form="invite">
            Send
          </Button>
        </DialogActions>
      </DialogPopup>
    </Dialog>
  )
}

export function LongText() {
  return (
    <Dialog>
      <DialogTrigger variant="outline">Read the terms</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Terms of use</DialogTitle>
        <DialogDescription>Read them to the end before you accept.</DialogDescription>
        <ScrollArea aria-label="Text of the terms" maxHeight={272}>
          <div className="flex w-96 max-w-full flex-col gap-group">
            {TERMS.map((term) => (
              <Text key={term} as="p">
                {term}
              </Text>
            ))}
          </div>
        </ScrollArea>
        <DialogActions>
          <DialogClose>Decline</DialogClose>
          <DialogClose variant="solid">Accept</DialogClose>
        </DialogActions>
      </DialogPopup>
    </Dialog>
  )
}

export function MenuInside() {
  return (
    <Dialog>
      <DialogTrigger variant="outline">Members</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Members</DialogTitle>
        <DialogDescription>Three people can change this project.</DialogDescription>
        <div className="flex w-72 max-w-full flex-col gap-group">
          {MEMBERS.map((member) => (
            <div key={member} className="flex items-center justify-between">
              <Text>{member}</Text>
              <Menu>
                <MenuTrigger variant="soft" aria-label={`Role of ${member}`} iconEnd={<ChevronDown />}>
                  Editor
                </MenuTrigger>
                <MenuContent>
                  <MenuItem>Viewer</MenuItem>
                  <MenuItem>Owner</MenuItem>
                  <MenuItem tone="danger">Remove</MenuItem>
                </MenuContent>
              </Menu>
            </div>
          ))}
        </div>
        <DialogActions>
          <DialogClose variant="solid">Done</DialogClose>
        </DialogActions>
      </DialogPopup>
    </Dialog>
  )
}
