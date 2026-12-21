'use client'

import { AlertDialog, AlertDialogTrigger, confirm } from '@mattymroz/tessera/alert-dialog'
import { Button } from '@mattymroz/tessera/button'
import { DialogActions, DialogClose, DialogDescription, DialogPopup, DialogTitle } from '@mattymroz/tessera/dialog'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const wait = (time: number) => new Promise<void>((resolve) => window.setTimeout(resolve, time))

export function Preview() {
  const [state, setState] = useState('The project has 24 pages.')
  const remove = async () => {
    const sure = await confirm({
      title: 'Delete the project?',
      description: 'All 24 pages and their history are gone for good.',
      tone: 'danger',
      confirmLabel: 'Delete',
      cancelLabel: 'Keep it',
    })
    if (sure) setState('The project is gone.')
  }
  return (
    <div className="flex flex-col items-center gap-group">
      <Button variant="raised" onClick={() => void remove()}>
        Delete project
      </Button>
      <Text variant="description">{state}</Text>
    </div>
  )
}

export function Danger() {
  const ask = () =>
    confirm({
      title: 'Delete page 12?',
      description: 'The page and its history are removed.',
      tone: 'danger',
      confirmLabel: 'Delete',
      cancelLabel: 'Cancel',
    })
  return (
    <Button variant="raised" onClick={() => void ask()}>
      Delete page
    </Button>
  )
}

export function Neutral() {
  const ask = () =>
    confirm({
      title: 'Delete page 12?',
      description: 'The page and its history are removed.',
      confirmLabel: 'Delete',
      cancelLabel: 'Cancel',
    })
  return (
    <Button variant="raised" onClick={() => void ask()}>
      Delete page
    </Button>
  )
}

export function Short() {
  const ask = () => confirm({ title: 'Delete page 12 for good?', tone: 'danger', confirmLabel: 'Delete', cancelLabel: 'Cancel' })
  return (
    <Button variant="raised" onClick={() => void ask()}>
      Delete page
    </Button>
  )
}

export function Slow() {
  const ask = () =>
    confirm({
      title: 'Publish the project?',
      description: 'Everyone with the link will see it.',
      confirmLabel: 'Publish',
      cancelLabel: 'Not yet',
      onConfirm: () => wait(1500),
    })
  return (
    <Button variant="solid" onClick={() => void ask()}>
      Publish
    </Button>
  )
}

export function Failing() {
  const ask = () =>
    confirm({
      title: 'Reset the shortcuts?',
      description: 'Your own shortcuts are replaced with the default ones.',
      tone: 'danger',
      confirmLabel: 'Reset',
      cancelLabel: 'Cancel',
      onConfirm: async () => {
        await wait(800)
        throw new Error('The settings file is open in another window. Close it and try again.')
      },
    })
  return (
    <Button variant="outline" onClick={() => void ask()}>
      Reset shortcuts
    </Button>
  )
}

export function OwnParts() {
  return (
    <AlertDialog>
      <AlertDialogTrigger variant="outline">Close the file</AlertDialogTrigger>
      <DialogPopup>
        <DialogTitle>Save the changes?</DialogTitle>
        <DialogDescription>Without saving, your work since 14:20 is lost.</DialogDescription>
        <DialogActions>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="soft">Discard</DialogClose>
          <DialogClose variant="solid">Save</DialogClose>
        </DialogActions>
      </DialogPopup>
    </AlertDialog>
  )
}
