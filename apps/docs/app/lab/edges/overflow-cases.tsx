import { Accordion, AccordionItem } from '@mattymroz/tessera/accordion'
import { ActionButton } from '@mattymroz/tessera/action-button'
import { Alert } from '@mattymroz/tessera/alert'
import { AlertDialog, AlertDialogTrigger } from '@mattymroz/tessera/alert-dialog'
import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Banner } from '@mattymroz/tessera/banner'
import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Breadcrumb, BreadcrumbItem } from '@mattymroz/tessera/breadcrumb'
import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Calendar } from '@mattymroz/tessera/calendar'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Carousel } from '@mattymroz/tessera/carousel'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { ChipGroup } from '@mattymroz/tessera/chip-group'
import { ChoiceCard, ChoiceCardGroup } from '@mattymroz/tessera/choice-card'
import { CodeBlock } from '@mattymroz/tessera/code'
import { ColorPicker } from '@mattymroz/tessera/color-picker'
import { Combobox, ComboboxContent, ComboboxInput } from '@mattymroz/tessera/combobox'
import { Command } from '@mattymroz/tessera/command'
import { ContextMenu, ContextMenuArea, ContextMenuContent } from '@mattymroz/tessera/context-menu'
import { Counter } from '@mattymroz/tessera/counter'
import { CycleButton } from '@mattymroz/tessera/cycle-button'
import { DateField } from '@mattymroz/tessera/date-field'
import { DescriptionItem, DescriptionList } from '@mattymroz/tessera/description-list'
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from '@mattymroz/tessera/dialog'
import { Dropzone, DropzoneFile, DropzoneFiles } from '@mattymroz/tessera/dropzone'
import { DurationField } from '@mattymroz/tessera/duration-field'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import { ExpandableText } from '@mattymroz/tessera/expandable-text'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Heading } from '@mattymroz/tessera/heading'
import { ImageCompare } from '@mattymroz/tessera/image-compare'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { Input } from '@mattymroz/tessera/input'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Link as TextLink } from '@mattymroz/tessera/link'
import { LinkField } from '@mattymroz/tessera/link-field'
import { Listbox } from '@mattymroz/tessera/listbox'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@mattymroz/tessera/menu'
import { Menubar, MenubarMenu } from '@mattymroz/tessera/menubar'
import { LevelField, Meter } from '@mattymroz/tessera/meter'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { NavigationMenu, NavigationMenuGroup, NavigationMenuItem, NavigationMenuLink } from '@mattymroz/tessera/navigation-menu'
import { NumberField } from '@mattymroz/tessera/number-field'
import { OtpField } from '@mattymroz/tessera/otp-field'
import { Pagination } from '@mattymroz/tessera/pagination'
import { PasswordField } from '@mattymroz/tessera/password-field'
import { Picture } from '@mattymroz/tessera/picture'
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@mattymroz/tessera/popover'
import { PreviewCard, PreviewCardHeader } from '@mattymroz/tessera/preview-card'
import { Progress } from '@mattymroz/tessera/progress'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Rating } from '@mattymroz/tessera/rating'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { SearchField } from '@mattymroz/tessera/search-field'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import { SelectionBar } from '@mattymroz/tessera/selection-bar'
import { Separator } from '@mattymroz/tessera/separator'
import { Sheet, SheetActions, SheetClose, SheetDescription, SheetPopup, SheetTitle, SheetTrigger } from '@mattymroz/tessera/sheet'
import { ShortcutField } from '@mattymroz/tessera/shortcut-field'
import { Sidebar, SidebarBody, SidebarFold, SidebarFooter } from '@mattymroz/tessera/sidebar'
import { Skeleton, SkeletonText } from '@mattymroz/tessera/skeleton'
import { Slider } from '@mattymroz/tessera/slider'
import { SortableList } from '@mattymroz/tessera/sortable-list'
import { Spinner } from '@mattymroz/tessera/spinner'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Stepper, Timeline, TimelineItem } from '@mattymroz/tessera/stepper'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { Switch } from '@mattymroz/tessera/switch'
import { Table, TableBody, TableCell, TableRow } from '@mattymroz/tessera/table'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { TagField } from '@mattymroz/tessera/tag-field'
import { Stat } from '@mattymroz/tessera/stat'
import { StatusDot } from '@mattymroz/tessera/status-dot'
import { Text } from '@mattymroz/tessera/text'
import { Textarea } from '@mattymroz/tessera/textarea'
import { Toggle } from '@mattymroz/tessera/toggle'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Toolbar, ToolbarButton, ToolbarToggle } from '@mattymroz/tessera/toolbar'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import { Tree } from '@mattymroz/tessera/tree'
import CircleAlert from 'lucide-react/icons/circle-alert'
import Link from 'lucide-react/icons/link'
import Plus from 'lucide-react/icons/plus'
import type { ReactNode } from 'react'
import { LeavesOverflow } from './sections/leaves'
import { ToastSample } from './toast-sample'

export type OverflowCase = readonly [name: string, render: (text: string) => ReactNode]

const LINK_LABELS = { paste: 'Paste', confirm: 'Add', wrong: 'Not an address', open: 'opens in a new tab', copy: 'Copy', copied: 'Copied', notCopied: 'Not copied', remove: 'Remove' }

const ACTIONS: readonly OverflowCase[] = [
  ['button', (text) => <Button variant="outline" icon={<Plus />}>{text}</Button>],
  [
    'button-group',
    (text) => (
      <ButtonGroup variant="track" aria-label="Long group">
        <Button>{text}</Button>
        <Button>{text}</Button>
      </ButtonGroup>
    ),
  ],
  ['toggle', (text) => <Toggle icon={<Plus />}>{text}</Toggle>],
  [
    'toggle-group',
    (text) => (
      <ToggleGroup aria-label="Long choice" defaultValue="first">
        <ToggleGroupItem value="first">{text}</ToggleGroupItem>
        <ToggleGroupItem value="second">{text}</ToggleGroupItem>
      </ToggleGroup>
    ),
  ],
  [
    'toolbar',
    (text) => (
      <Toolbar aria-label={`Tools ${text.slice(0, 6)}`}>
        <ToolbarToggle label={text} showLabel icon={<Plus />} />
        <ToolbarButton label={text} />
      </Toolbar>
    ),
  ],
  [
    'link',
    (text) => (
      <TextLink href="#long" variant="draw" external="opens in a new tab">
        {text}
      </TextLink>
    ),
  ],
  [
    'selection-bar',
    (text) => (
      <SelectionBar variant="raised" aria-label={`Chosen ${text.slice(0, 6)}`} count={3} total={128} label={(count) => `${count} ${text}`} clearLabel="Clear" onClear={() => undefined}>
        <ToolbarButton label={text} showLabel icon={<Plus />} />
      </SelectionBar>
    ),
  ],
  [
    'sortable-list',
    (text) => (
      <SortableList
        numbers
        aria-label={`Order ${text.slice(0, 6)}`}
        items={[
          { id: 'first', name: text },
          { id: 'second', name: 'Short' },
        ]}
        onItemsChange={() => undefined}
        labels={{ handle: (name) => `Move ${name}`, hint: 'Space lifts the row', lifted: String, moved: String, dropped: String, cancelled: String }}
      />
    ),
  ],
  [
    'cycle-button',
    (text) => (
      <CycleButton
        aria-label={`Mode ${text.slice(0, 6)}`}
        modes={[
          { value: 'first', label: text, icon: <Link /> },
          { value: 'second', label: 'Short' },
          { value: 'third', label: text },
        ]}
      />
    ),
  ],
  [
    'action-button',
    (text) => (
      <>
        <ActionButton variant="soft" state="working" clock stopLabel="Stop" workingLabel={text} doneLabel="Saved" failedLabel="Try again">
          Save
        </ActionButton>
        <ActionButton variant="soft" tone="danger" hold icon={<Plus />} workingLabel="Deleting" doneLabel="Deleted" failedLabel="Try again">
          {text}
        </ActionButton>
      </>
    ),
  ],
]

const INPUTS: readonly OverflowCase[] = [
  [
    'field',
    (text) => (
      <Field invalid>
        <FieldLabel>{text}</FieldLabel>
        <FieldDescription>{text}</FieldDescription>
        <Input defaultValue={text} />
        <FieldError match>{text}</FieldError>
      </Field>
    ),
  ],
  ['input', (text) => <Input aria-label="Long value" defaultValue={text} start={<Link />} />],
  ['textarea', (text) => <Textarea aria-label="Long notes" defaultValue={text} limit={40} resizable resizeLabel="Drag to resize" />],
  [
    'search-field',
    (text) => (
      <>
        <SearchField aria-label="Long search" placeholder={text} clearLabel="Clear" shortcut="ctrl+9" />
        <SearchField variant="button" aria-label="Long search with a button" defaultValue={text} clearLabel="Clear" searchLabel="Search" />
      </>
    ),
  ],
  [
    'password-field',
    (text) => (
      <>
        <PasswordField aria-label="Long password" showLabel="Show" capsLockLabel="Caps Lock is on" defaultValue={text} defaultRevealed start={<Link />} />
        <PasswordField variant="word" aria-label="Long password with a word" showLabel="Show" hideLabel="Hide" capsLockLabel="Caps Lock is on" defaultValue={text} />
      </>
    ),
  ],
  [
    'inline-edit',
    (text) => (
      <>
        <InlineEdit aria-label="Long name" placeholder="Name" defaultValue={text} />
        <InlineEdit variant="buttons" labels={{ edit: 'Edit', save: 'Save', cancel: 'Cancel' }} aria-label="Long name with buttons" placeholder="Name" defaultValue={text} />
        <InlineEdit multiline aria-label="Long note" placeholder="Note" defaultValue={text} />
      </>
    ),
  ],
  [
    'shortcut-field',
    (text) => (
      <>
        <ShortcutField aria-label="Long placeholder" placeholder={text} recordingLabel={text} clearLabel="Clear" />
        <ShortcutField aria-label="Long key" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear" keyNames={{ ctrl: text }} defaultValue="ctrl+alt+shift+k" />
        <ShortcutField caps="joined" aria-label="Long keys joined" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear" keyNames={{ ctrl: text }} defaultValue="ctrl+alt+shift+k" />
        <ShortcutField variant="inline" aria-label="Long keys in a row" placeholder="No shortcut" recordingLabel="Press the keys" keyNames={{ ctrl: text }} defaultValue="ctrl+alt+shift+k" />
      </>
    ),
  ],
  [
    'link-field',
    (text) => (
      <>
        <LinkField aria-label="Long address" placeholder={text} labels={LINK_LABELS} defaultValue={`a-very-long-name-of-a-place.example/${encodeURIComponent(text)}`} />
        <LinkField variant="pill" aria-label="Long pill" placeholder={text} labels={LINK_LABELS} />
        <LinkField variant="card" aria-label="Long page" placeholder={text} labels={LINK_LABELS} defaultValue="example.com" page={{ title: text, description: text }} />
      </>
    ),
  ],
  [
    'duration-field',
    (text) => (
      <>
        <DurationField aria-label={text} locale="en" defaultValue={5400} />
        <DurationField variant="stepper" stepLabels={['Less', 'More']} aria-label={`${text}, with buttons`} locale="en" defaultValue={5400} />
        <DurationField aria-label={`${text}, with ready lengths`} locale="en" presetsLabel="Usual lengths" presets={[900, 1800]} defaultValue={5400} />
      </>
    ),
  ],
  ['number-field', (text) => <NumberField aria-label="Long number" start={text} unit={text} defaultValue={123456789012} />],
  [
    'otp-field',
    (text) => (
      <>
        <OtpField aria-label={text} cellLabel={(place, length) => `Digit ${place} of ${length}`} groups={[3, 3]} defaultValue="4817" />
        <OtpField aria-label={`${text} again`} variant="field" cellLabel={(place, length) => `Digit ${place} of ${length}`} length={8} defaultValue="4817" />
      </>
    ),
  ],
  [
    'select',
    (text) => (
      <Select defaultValue="first">
        <SelectTrigger variant="outline" aria-label="Long choice" placeholder="Pick" labels={{ first: text }} />
        <SelectContent>
          <SelectItem value="first" trail={text}>
            {text}
          </SelectItem>
        </SelectContent>
      </Select>
    ),
  ],
  [
    'combobox',
    (text) => (
      <Combobox options={[{ value: 'first', label: text }]} defaultValue="first">
        <ComboboxInput aria-label="Long option" clearLabel="Clear" />
        <ComboboxContent empty={text} />
      </Combobox>
    ),
  ],
  [
    'tag-field',
    (text) => (
      <TagField
        aria-label={`Tags ${text.slice(0, 6)}`}
        options={[{ value: 'first', label: text }]}
        empty={text}
        placeholder={text}
        removeLabel={(tag) => `Remove ${tag}`}
        changeLabel={(tags, news) => `${tags}: ${news}`}
        defaultValue={['first', 'second']}
      />
    ),
  ],
  [
    'dropzone',
    (text) => (
      <>
        <Dropzone
          variant="row"
          title={text}
          description={text}
          browseLabel={text}
          dropLabel={() => text}
          addedLabel={() => text}
          rejectionLabel={() => text}
          onFiles={() => undefined}
        />
        <DropzoneFiles aria-label={`Files ${text.slice(0, 6)}`}>
          <DropzoneFile name={text} detail={text} progress={0.5} onRemove={() => undefined} removeLabel={text} />
        </DropzoneFiles>
      </>
    ),
  ],
  [
    'chip-group',
    (text) => (
      <>
        <ChipGroup aria-label={`Filters ${text.slice(0, 6)}`} options={[{ value: 'long', label: text, icon: <Link />, trail: 128 }]} defaultValue={['long']} />
        <ChipGroup
          aria-label={`Folded ${text.slice(0, 6)}`}
          variant="check"
          options={['first', 'second', 'third'].map((value) => ({ value, label: text }))}
          max={1}
          moreLabel={(hidden) => `${hidden} ${text}`}
          lessLabel={text}
        />
      </>
    ),
  ],
  [
    'listbox',
    (text) => (
      <Listbox
        aria-label={`List ${text.slice(0, 6)}`}
        multiple
        mark="check"
        options={[
          { label: text, options: [{ value: 'first', label: text, icon: <Link />, trail: text }] },
          { value: 'second', label: text },
        ]}
        defaultValue={['first', 'second']}
      />
    ),
  ],
  ['checkbox', (text) => <Checkbox defaultChecked>{text}</Checkbox>],
  [
    'choice-card',
    (text) => (
      <>
        <ChoiceCardGroup multiple aria-label={`Extras ${text.slice(0, 6)}`} defaultValue={['long']}>
          <ChoiceCard value="long" title={text} description={text} trail={text} />
        </ChoiceCardGroup>
        <ChoiceCardGroup aria-label={`Delivery ${text.slice(0, 6)}`} variant="row">
          <ChoiceCard value="long" title={text} description={text} trail="$9" />
        </ChoiceCardGroup>
      </>
    ),
  ],
  [
    'radio',
    (text) => (
      <RadioGroup aria-label="Long choice" defaultValue="first">
        <Radio value="first">{text}</Radio>
      </RadioGroup>
    ),
  ],
  [
    'switch',
    (text) => (
      <Field>
        <FieldLabel>{text}</FieldLabel>
        <Switch defaultChecked />
      </Field>
    ),
  ],
  ['slider', (text) => <Slider min={0} max={100} defaultValue={40} label={text} />],
  ['rating', (text) => <Rating aria-label={text} words={['None', 'Poor', 'Fair', text, 'Great', 'Excellent']} valueLabel={(value, count) => `${value} of ${count}`} defaultValue={3} />],
  [
    'swatch',
    (text) => (
      <SwatchGroup aria-label={`Colors ${text.slice(0, 6)}`} defaultValue="1">
        {Array.from({ length: 12 }, (_, index) => (
          <Swatch key={index} value={String(index)} color="gray" aria-label={`${text.slice(0, 6)} ${index}`} />
        ))}
      </SwatchGroup>
    ),
  ],
  [
    'color-picker',
    (text) => (
      <ColorPicker
        aria-label="Long color"
        labels={{ open: text, value: text, saturation: text, brightness: text, hue: text, opacity: text, eyedropper: text, swatches: text, format: text }}
        defaultValue={text}
      />
    ),
  ],
  ['calendar', (text) => <Calendar locale="en-US" labels={{ previous: text, next: text, choose: text }} weekLabel={text} defaultValue="2026-12-24" today="2026-12-22" />],
  [
    'date-field',
    (text) => (
      <>
        <DateField aria-label="Long date" locale="en-US" labels={{ open: text, previous: text, next: text, choose: text }} timeLabel={text} defaultValue="2026-12-24T22:48" />
        <DateField variant="button" aria-label="Long button" placeholder={text} locale="en-US" labels={{ open: text, previous: text, next: text, choose: text }} />
      </>
    ),
  ],
]

const NAVIGATION: readonly OverflowCase[] = [
  [
    'nav',
    (text) => (
      <Nav aria-label={`Long ${text.slice(0, 6)}`}>
        <NavItem href="#long" current trail={128}>
          {text}
        </NavItem>
        <NavItem href="#long">{text}</NavItem>
      </Nav>
    ),
  ],
  [
    'navigation-menu',
    (text) => (
      <NavigationMenu aria-label={`Panels ${text.slice(0, 6)}`} menuLabel={text} closeLabel={text} actions={<Button>{text}</Button>}>
        <NavigationMenuItem label={text}>
          <NavigationMenuGroup label={text}>
            <NavigationMenuLink href="#long" title={text} description={text} />
          </NavigationMenuGroup>
        </NavigationMenuItem>
        <NavigationMenuItem label={text} href="#long" />
      </NavigationMenu>
    ),
  ],
  [
    'sidebar',
    (text) => (
      <div className="h-48 max-w-full">
        <Sidebar aria-label={`Column ${text.slice(0, 6)}`}>
          <SidebarBody>
            <Nav aria-label={`Rows ${text.slice(0, 6)}`}>
              <NavItem href="#long" current trail={128}>
                {text}
              </NavItem>
            </Nav>
          </SidebarBody>
          <SidebarFooter>
            <SidebarFold foldLabel={text} unfoldLabel={text} />
          </SidebarFooter>
        </Sidebar>
      </div>
    ),
  ],
  [
    'tabs',
    (text) => (
      <Tabs defaultValue="first">
        <TabsList aria-label="Long tabs">
          <Tab value="first">{text}</Tab>
          <Tab value="second">{text}</Tab>
        </TabsList>
        <TabPanel value="first">{text}</TabPanel>
        <TabPanel value="second">{text}</TabPanel>
      </Tabs>
    ),
  ],
  [
    'stepper',
    (text) => (
      <>
        {(['horizontal', 'vertical'] as const).map((orientation) => (
          <Stepper
            key={orientation}
            orientation={orientation}
            aria-label={`Steps ${orientation} ${text.slice(0, 6)}`}
            steps={[{ label: text, description: text }, { label: text }]}
            value={0}
            stateLabels={{ done: 'Done', current: 'Open', error: 'Failed', upcoming: 'Later' }}
            countLabel={(at, count) => `${at} of ${count}`}
          />
        ))}
        <Timeline aria-label={`History ${text.slice(0, 6)}`}>
          <TimelineItem title={text} description={text} time={text} />
        </Timeline>
      </>
    ),
  ],
  [
    'breadcrumb',
    (text) => (
      <Breadcrumb aria-label={`Path ${text.slice(0, 6)}`} moreLabel="Levels in between">
        <BreadcrumbItem href="#long">{text}</BreadcrumbItem>
        <BreadcrumbItem>{text}</BreadcrumbItem>
      </Breadcrumb>
    ),
  ],
  [
    'pagination',
    (text) => (
      <Pagination
        aria-label={`Pages ${text.slice(0, 6)}`}
        count={128000}
        defaultPage={64000}
        previousLabel="Previous page"
        nextLabel="Next page"
        pageLabel={(page) => `Page ${page}`}
      />
    ),
  ],
  [
    'menu',
    (text) => (
      <Menu>
        <MenuTrigger variant="outline">{text}</MenuTrigger>
        <MenuContent>
          <MenuItem trail={text}>{text}</MenuItem>
        </MenuContent>
      </Menu>
    ),
  ],
  [
    'context-menu',
    (text) => (
      <ContextMenu>
        <ContextMenuArea>
          <Text as="p">{text}</Text>
        </ContextMenuArea>
        <ContextMenuContent>
          <MenuItem trail={text}>{text}</MenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  ],
  [
    'menubar',
    (text) => (
      <Menubar moreLabel="More menus">
        <MenubarMenu label={text}>
          <MenuItem trail={text}>{text}</MenuItem>
        </MenubarMenu>
      </Menubar>
    ),
  ],
  ['tree', (text) => <Tree aria-label={`Files ${text.slice(0, 6)}`} nodes={[{ id: 'long', label: text, trail: 128, children: [{ id: 'inner', label: text }] }]} defaultExpanded={['long']} />],
  [
    'command',
    (text) => (
      <Command
        aria-label={`Commands ${text.slice(0, 6)}`}
        placeholder={text}
        empty={text}
        groups={[{ label: text, options: [{ id: 'long', label: text, hint: text, icon: <Plus />, keys: ['Ctrl', 'K'] }] }]}
        hints={text}
      />
    ),
  ],
]

const OVERLAYS: readonly OverflowCase[] = [
  [
    'dialog',
    (text) => (
      <Dialog>
        <DialogTrigger variant="outline">{text}</DialogTrigger>
        <DialogPopup>
          <DialogTitle>{text}</DialogTitle>
        </DialogPopup>
      </Dialog>
    ),
  ],
  [
    'alert-dialog',
    (text) => (
      <AlertDialog>
        <AlertDialogTrigger variant="outline">{text}</AlertDialogTrigger>
        <DialogPopup>
          <DialogTitle>{text}</DialogTitle>
        </DialogPopup>
      </AlertDialog>
    ),
  ],
  [
    'popover',
    (text) => (
      <Popover>
        <PopoverTrigger variant="outline">{text}</PopoverTrigger>
        <PopoverPopup>
          <PopoverTitle>{text}</PopoverTitle>
        </PopoverPopup>
      </Popover>
    ),
  ],
  [
    'preview-card',
    (text) => (
      <PreviewCard content={<PreviewCardHeader title={text} description={text} />}>
        <Button variant="outline">{text}</Button>
      </PreviewCard>
    ),
  ],
  [
    'sheet',
    (text) => (
      <Sheet>
        <SheetTrigger variant="outline">{text}</SheetTrigger>
        <SheetPopup>
          <SheetTitle>{text}</SheetTitle>
          <SheetDescription>{text}</SheetDescription>
          <SheetActions>
            <SheetClose variant="solid">{text}</SheetClose>
          </SheetActions>
        </SheetPopup>
      </Sheet>
    ),
  ],
  [
    'tooltip',
    (text) => (
      <Tooltip content={text}>
        <Button variant="outline">{text}</Button>
      </Tooltip>
    ),
  ],
  ['toast', (text) => <ToastSample text={text} />],
]

const DISPLAY: readonly OverflowCase[] = [
  ['text', (text) => <Text as="p">{text}</Text>],
  ['heading', (text) => <Heading level={3}>{text}</Heading>],
  ['badge', (text) => <Badge numeric dot>{text}</Badge>],
  [
    'kbd',
    (text) => (
      <>
        <Kbd keys={[text, 'K']} />
        <Kbd variant="plus" keys={[text, 'K']} />
      </>
    ),
  ],
  [
    'avatar',
    (text) => (
      <Avatar alt={text} status={{ tone: 'success', label: text }}>
        {text}
      </Avatar>
    ),
  ],
  [
    'card',
    (text) => (
      <Card>
        <CardHeader level={3} title={text} description={text} action={<Button variant="soft">{text}</Button>} />
        <Text as="p">{text}</Text>
        <CardActions>
          <Button>{text}</Button>
          <Button variant="solid">{text}</Button>
        </CardActions>
      </Card>
    ),
  ],
  [
    'table',
    (text) => (
      <Table aria-label={`Table ${text.slice(0, 6)}`}>
        <TableBody>
          <TableRow>
            <TableCell>{text}</TableCell>
            <TableCell numeric>{text}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  ],
  ['code', (text) => <CodeBlock title={text}>{text}</CodeBlock>],
  ['separator', (text) => <Separator>{text}</Separator>],
  [
    'item',
    (text) => (
      <ItemList>
        <Item href="#long" current icon={<Link />} title={text} description={text} badge={<Badge>{text.slice(0, 6)}</Badge>} trail={text} actions={<Button variant="soft">{text}</Button>} />
        <Item icon={<Link />} title={text} />
      </ItemList>
    ),
  ],
  [
    'carousel',
    (text) => (
      <>
        {(['row', 'focus', 'single'] as const).map((variant) => (
          <Carousel
            key={variant}
            variant={variant}
            title={variant === 'row' ? <Text variant="label">{text}</Text> : undefined}
            indicator={variant === 'single' ? 'count' : 'dots'}
            aria-label={`Slides ${variant} ${text.slice(0, 6)}`}
            previousLabel="Back"
            nextLabel="On"
            placeLabel={(at, count) => `${at} of ${count} ${text}`}
          >
            <Text as="div">{text}</Text>
            <Text as="div">{text}</Text>
            <Text as="div">{text}</Text>
          </Carousel>
        ))}
      </>
    ),
  ],
]

const FEEDBACK: readonly OverflowCase[] = [
  [
    'alert',
    (text) => (
      <Alert tone="danger" icon={<CircleAlert />} title={text}>
        {text}
      </Alert>
    ),
  ],
  ['progress', (text) => <Progress label={text} value={40} max={100} format={(value) => `${value} ${text.slice(0, 12)}`} />],
  [
    'meter',
    (text) => (
      <>
        <Meter label={text} max={100} parts={[{ label: text, value: 40 }]} format={(value) => `${value} ${text}`} levels={[{ from: 0, label: text }]} />
        <Meter layout="inside" label={text} value={40} max={100} format={(value) => `${value} ${text}`} levels={[{ from: 0, label: text }]} />
        <LevelField aria-label={text} bars={8} defaultValue={9} stepLabels={[text, text]} format={() => text} />
      </>
    ),
  ],
  ['progress-ring', (text) => <ProgressRing aria-label={text} value={40} max={100} />],
  ['spinner', (text) => <Spinner aria-label={text} />],
  [
    'skeleton',
    (text) => (
      <Skeleton loading>
        <Text as="p">
          <SkeletonText>{text}</SkeletonText>
        </Text>
      </Skeleton>
    ),
  ],
  ['empty-state', (text) => <EmptyState level={3} icon={<Link />} title={text} description={text} actions={<Button variant="soft">{text}</Button>} />],
]

const LAYOUT: readonly OverflowCase[] = [
  [
    'accordion',
    (text) => (
      <Accordion level={3} defaultValue={['long']}>
        <AccordionItem value="long" title={text}>
          {text}
        </AccordionItem>
      </Accordion>
    ),
  ],
  [
    'scroll-area',
    (text) => (
      <ScrollArea aria-label={`Area ${text.slice(0, 6)}`} maxHeight={60}>
        <Text as="p">{text}</Text>
      </ScrollArea>
    ),
  ],
  ['leaves', (text) => <LeavesOverflow text={text} />],
  [
    'splitter',
    (text) => (
      <div className="h-80">
        <Splitter>
          <SplitterPanel min={40}>
            <Text as="p">{text}</Text>
          </SplitterPanel>
          <SplitterHandle aria-label={`Handle ${text.slice(0, 6)}`} />
          <SplitterPanel min={40}>
            <Text as="p">{text}</Text>
          </SplitterPanel>
        </Splitter>
      </div>
    ),
  ],
]

const GRAY = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'%3E%3Cpath fill='%23999' d='M0 0h3v2H0z'/%3E%3C/svg%3E"
const NUMBERS_AND_PICTURES: readonly OverflowCase[] = [
  [
    'banner',
    (text) => (
      <Banner aria-label={`News ${text.slice(0, 6)}`} action={<Button>{text}</Button>} dismissLabel={text} onDismiss={() => undefined}>
        {text}
      </Banner>
    ),
  ],
  [
    'bento',
    (text) => (
      <Bento>
        <BentoItem>
          <Text as="div">{text}</Text>
        </BentoItem>
      </Bento>
    ),
  ],
  ['counter', () => <Counter value={123456789} />],
  [
    'description-list',
    (text) => (
      <DescriptionList layout="stacked">
        <DescriptionItem label={text}>{text}</DescriptionItem>
      </DescriptionList>
    ),
  ],
  [
    'expandable-text',
    (text) => (
      <ExpandableText lines={2} moreLabel={text} lessLabel={text}>
        {text}
      </ExpandableText>
    ),
  ],
  ['image-compare', (text) => <ImageCompare aria-label={text} before={{ src: GRAY, alt: text, label: text }} after={{ src: GRAY, alt: '', label: text }} />],
  ['picture', (text) => <Picture src={GRAY} alt={text} caption={text} />],
  ['stat', (text) => <Stat label={text} value={1284} note={text} />],
  ['status-dot', (text) => <StatusDot>{text}</StatusDot>],
]

export const OVERFLOW_CASES: readonly OverflowCase[] = [...ACTIONS, ...INPUTS, ...NAVIGATION, ...OVERLAYS, ...DISPLAY, ...FEEDBACK, ...LAYOUT, ...NUMBERS_AND_PICTURES]
