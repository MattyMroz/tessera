import { Accordion, AccordionItem } from '@mattymroz/tessera/accordion'
import { Alert } from '@mattymroz/tessera/alert'
import { AlertDialog, AlertDialogTrigger } from '@mattymroz/tessera/alert-dialog'
import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Breadcrumb, BreadcrumbItem } from '@mattymroz/tessera/breadcrumb'
import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { CodeBlock } from '@mattymroz/tessera/code'
import { ColorPicker } from '@mattymroz/tessera/color-picker'
import { Combobox, ComboboxContent, ComboboxInput } from '@mattymroz/tessera/combobox'
import { ContextMenu, ContextMenuArea, ContextMenuContent } from '@mattymroz/tessera/context-menu'
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from '@mattymroz/tessera/dialog'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Link as TextLink } from '@mattymroz/tessera/link'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@mattymroz/tessera/menu'
import { Menubar, MenubarMenu } from '@mattymroz/tessera/menubar'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Pagination } from '@mattymroz/tessera/pagination'
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@mattymroz/tessera/popover'
import { Progress } from '@mattymroz/tessera/progress'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import { Separator } from '@mattymroz/tessera/separator'
import { Sheet, SheetActions, SheetClose, SheetDescription, SheetPopup, SheetTitle, SheetTrigger } from '@mattymroz/tessera/sheet'
import { Skeleton, SkeletonText } from '@mattymroz/tessera/skeleton'
import { Slider } from '@mattymroz/tessera/slider'
import { Spinner } from '@mattymroz/tessera/spinner'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { Switch } from '@mattymroz/tessera/switch'
import { Table, TableBody, TableCell, TableRow } from '@mattymroz/tessera/table'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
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
import { ToastSample } from './toast-sample'

export type OverflowCase = readonly [name: string, render: (text: string) => ReactNode]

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
  ['number-field', (text) => <NumberField aria-label="Long number" start={text} unit={text} defaultValue={123456789012} />],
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
  ['checkbox', (text) => <Checkbox defaultChecked>{text}</Checkbox>],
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

export const OVERFLOW_CASES: readonly OverflowCase[] = [...ACTIONS, ...INPUTS, ...NAVIGATION, ...OVERLAYS, ...DISPLAY, ...FEEDBACK, ...LAYOUT]
