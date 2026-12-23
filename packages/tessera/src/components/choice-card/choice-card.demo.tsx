'use client'

import { Card } from '@mattymroz/tessera/card'
import { ChoiceCard, ChoiceCardGroup } from '@mattymroz/tessera/choice-card'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import BookText from 'lucide-react/icons/book-text'
import FileText from 'lucide-react/icons/file-text'
import Images from 'lucide-react/icons/images'
import Type from 'lucide-react/icons/type'

export function Preview() {
  return (
    <Card title="Plan">
      <ChoiceCardGroup label="Plan" defaultValue="reader">
        <ChoiceCard value="free" title="Free" description="One library and 200 chapters." />
        <ChoiceCard value="reader" title="Reader" description="Every library, sync on three devices." />
        <ChoiceCard value="team" title="Team" description="Roles, comments and shared shelves." />
      </ChoiceCardGroup>
    </Card>
  )
}

export function Many() {
  return (
    <ChoiceCardGroup many label="What goes into the file" columns="fit" defaultChosenItems={['pages', 'script']}>
      <ChoiceCard value="pages" icon={<Images />} title="Pages" description="Every page with its lettering." />
      <ChoiceCard value="script" icon={<FileText />} title="Script" description="The words, page after page." />
      <ChoiceCard value="glossary" icon={<BookText />} title="Glossary" description="Names, places and titles." />
      <ChoiceCard value="fonts" icon={<Type />} title="Fonts" description="Only the ones this chapter uses." />
    </ChoiceCardGroup>
  )
}

export function Prices() {
  return (
    <ChoiceCardGroup label="How to pay" columns="fit" defaultValue="year">
      <ChoiceCard value="month" title="Every month" description="You can stop at any time.">
        <Text kind="lead">€6 a month</Text>
      </ChoiceCard>
      <ChoiceCard value="year" title="Once a year" description="Two months cost nothing.">
        <Text kind="lead">€60 a year</Text>
      </ChoiceCard>
    </ChoiceCardGroup>
  )
}

export function Alone() {
  return <ChoiceCard name="copy" value="yes" title="Keep a copy on this computer" description="It opens without the network and takes 2 GB." />
}

export function Extremes() {
  return (
    <Group axis="column">
      <ChoiceCardGroup label="Nothing chosen" columns={2}>
        <ChoiceCard value="long" title="A title that is long enough to take more than one line" description="Averyveryverylongwordwithoutasinglespaceinsideit" />
        <ChoiceCard value="short" title="Short" />
        <ChoiceCard value="off" title="Off" description="It cannot be chosen now." disabled />
        <ChoiceCard value="icon" icon={<Images />} title="With an icon alone" />
      </ChoiceCardGroup>
      <ChoiceCardGroup many label="All of it off" columns={2} defaultChosenItems={['kept']} disabled>
        <ChoiceCard value="kept" title="Chosen and off" description="It stays chosen." />
        <ChoiceCard value="left" title="Off" />
      </ChoiceCardGroup>
    </Group>
  )
}
