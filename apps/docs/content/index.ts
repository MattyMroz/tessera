import { GROUPS, type Page } from '../site/doc'
import { PILLARS } from '../site/pillars/pillars'
import type { SidebarGroup } from '../site/sidebar'
import * as accordionDemos from './accordion/demos'
import { doc as accordion } from './accordion/doc'
import * as alertDemos from './alert/demos'
import { doc as alert } from './alert/doc'
import * as alertDialogDemos from './alert-dialog/demos'
import { doc as alertDialog } from './alert-dialog/doc'
import * as avatarDemos from './avatar/demos'
import { doc as avatar } from './avatar/doc'
import * as badgeDemos from './badge/demos'
import { doc as badge } from './badge/doc'
import * as breadcrumbDemos from './breadcrumb/demos'
import { doc as breadcrumb } from './breadcrumb/doc'
import * as buttonDemos from './button/demos'
import { doc as button } from './button/doc'
import * as buttonGroupDemos from './button-group/demos'
import { doc as buttonGroup } from './button-group/doc'
import * as cardDemos from './card/demos'
import { doc as card } from './card/doc'
import * as checkboxDemos from './checkbox/demos'
import { doc as checkbox } from './checkbox/doc'
import * as codeDemos from './code/demos'
import { doc as code } from './code/doc'
import * as comboboxDemos from './combobox/demos'
import { doc as combobox } from './combobox/doc'
import * as contextMenuDemos from './context-menu/demos'
import { doc as contextMenu } from './context-menu/doc'
import * as dialogDemos from './dialog/demos'
import { doc as dialog } from './dialog/doc'
import * as emptyStateDemos from './empty-state/demos'
import { doc as emptyState } from './empty-state/doc'
import * as fieldDemos from './field/demos'
import { doc as field } from './field/doc'
import * as headingDemos from './heading/demos'
import { doc as heading } from './heading/doc'
import * as inputDemos from './input/demos'
import { doc as input } from './input/doc'
import * as kbdDemos from './kbd/demos'
import { doc as kbd } from './kbd/doc'
import * as menuDemos from './menu/demos'
import { doc as menu } from './menu/doc'
import * as menubarDemos from './menubar/demos'
import { doc as menubar } from './menubar/doc'
import * as navDemos from './nav/demos'
import { doc as nav } from './nav/doc'
import * as numberFieldDemos from './number-field/demos'
import { doc as numberField } from './number-field/doc'
import * as paginationDemos from './pagination/demos'
import { doc as pagination } from './pagination/doc'
import * as popoverDemos from './popover/demos'
import { doc as popover } from './popover/doc'
import * as progressDemos from './progress/demos'
import { doc as progress } from './progress/doc'
import * as progressRingDemos from './progress-ring/demos'
import { doc as progressRing } from './progress-ring/doc'
import * as radioDemos from './radio/demos'
import { doc as radio } from './radio/doc'
import * as scrollAreaDemos from './scroll-area/demos'
import { doc as scrollArea } from './scroll-area/doc'
import * as selectDemos from './select/demos'
import { doc as select } from './select/doc'
import * as separatorDemos from './separator/demos'
import { doc as separator } from './separator/doc'
import * as skeletonDemos from './skeleton/demos'
import { doc as skeleton } from './skeleton/doc'
import * as sliderDemos from './slider/demos'
import { doc as slider } from './slider/doc'
import * as spinnerDemos from './spinner/demos'
import { doc as spinner } from './spinner/doc'
import * as splitterDemos from './splitter/demos'
import { doc as splitter } from './splitter/doc'
import * as swatchDemos from './swatch/demos'
import { doc as swatch } from './swatch/doc'
import * as switchDemos from './switch/demos'
import { doc as switchDoc } from './switch/doc'
import * as tableDemos from './table/demos'
import { doc as table } from './table/doc'
import * as tabsDemos from './tabs/demos'
import { doc as tabs } from './tabs/doc'
import * as textDemos from './text/demos'
import { doc as text } from './text/doc'
import * as textareaDemos from './textarea/demos'
import { doc as textarea } from './textarea/doc'
import * as toastDemos from './toast/demos'
import { doc as toast } from './toast/doc'
import * as toggleDemos from './toggle/demos'
import { doc as toggle } from './toggle/doc'
import * as toggleGroupDemos from './toggle-group/demos'
import { doc as toggleGroup } from './toggle-group/doc'
import * as toolbarDemos from './toolbar/demos'
import { doc as toolbar } from './toolbar/doc'
import * as tooltipDemos from './tooltip/demos'
import { doc as tooltip } from './tooltip/doc'
import * as treeDemos from './tree/demos'
import { doc as tree } from './tree/doc'
import * as actionButtonDemos from './action-button/demos'
import { doc as actionButton } from './action-button/doc'
import * as calendarDemos from './calendar/demos'
import { doc as calendar } from './calendar/doc'
import * as choiceCardDemos from './choice-card/demos'
import { doc as choiceCard } from './choice-card/doc'
import * as colorPickerDemos from './color-picker/demos'
import { doc as colorPicker } from './color-picker/doc'
import * as commandDemos from './command/demos'
import { doc as command } from './command/doc'
import * as dateFieldDemos from './date-field/demos'
import { doc as dateField } from './date-field/doc'
import * as dropzoneDemos from './dropzone/demos'
import { doc as dropzone } from './dropzone/doc'
import * as itemDemos from './item/demos'
import { doc as item } from './item/doc'
import * as leavesDemos from './leaves/demos'
import { doc as leaves } from './leaves/doc'
import * as linkDemos from './link/demos'
import { doc as link } from './link/doc'
import * as otpFieldDemos from './otp-field/demos'
import { doc as otpField } from './otp-field/doc'
import * as previewCardDemos from './preview-card/demos'
import { doc as previewCard } from './preview-card/doc'
import * as sheetDemos from './sheet/demos'
import { doc as sheet } from './sheet/doc'
import * as stepperDemos from './stepper/demos'
import { doc as stepper } from './stepper/doc'
import * as tagFieldDemos from './tag-field/demos'
import { doc as tagField } from './tag-field/doc'
import * as carouselDemos from './carousel/demos'
import { doc as carousel } from './carousel/doc'
import * as meterDemos from './meter/demos'
import { doc as meter } from './meter/doc'
import * as navigationMenuDemos from './navigation-menu/demos'
import { doc as navigationMenu } from './navigation-menu/doc'
import * as ratingDemos from './rating/demos'
import { doc as rating } from './rating/doc'
import * as bannerDemos from './banner/demos'
import { doc as banner } from './banner/doc'
import * as bentoDemos from './bento/demos'
import { doc as bento } from './bento/doc'
import * as chipGroupDemos from './chip-group/demos'
import { doc as chipGroup } from './chip-group/doc'
import * as counterDemos from './counter/demos'
import { doc as counter } from './counter/doc'
import * as cycleButtonDemos from './cycle-button/demos'
import { doc as cycleButton } from './cycle-button/doc'
import * as descriptionListDemos from './description-list/demos'
import { doc as descriptionList } from './description-list/doc'
import * as durationFieldDemos from './duration-field/demos'
import { doc as durationField } from './duration-field/doc'
import * as expandableTextDemos from './expandable-text/demos'
import { doc as expandableText } from './expandable-text/doc'
import * as imageCompareDemos from './image-compare/demos'
import { doc as imageCompare } from './image-compare/doc'
import * as inlineEditDemos from './inline-edit/demos'
import { doc as inlineEdit } from './inline-edit/doc'
import * as linkFieldDemos from './link-field/demos'
import { doc as linkField } from './link-field/doc'
import * as listboxDemos from './listbox/demos'
import { doc as listbox } from './listbox/doc'
import * as passwordFieldDemos from './password-field/demos'
import { doc as passwordField } from './password-field/doc'
import * as searchFieldDemos from './search-field/demos'
import { doc as searchField } from './search-field/doc'
import * as selectionBarDemos from './selection-bar/demos'
import { doc as selectionBar } from './selection-bar/doc'

import * as shortcutFieldDemos from './shortcut-field/demos'
import { doc as shortcutField } from './shortcut-field/doc'
import * as sidebarDemos from './sidebar/demos'
import { doc as sidebar } from './sidebar/doc'
import * as sortableListDemos from './sortable-list/demos'
import { doc as sortableList } from './sortable-list/doc'
import * as pictureDemos from './picture/demos'
import { doc as picture } from './picture/doc'
import * as statDemos from './stat/demos'
import { doc as stat } from './stat/doc'
import * as statusDotDemos from './status-dot/demos'
import { doc as statusDot } from './status-dot/doc'

const ALL_PAGES: readonly Page[] = [

  { doc: button, demos: buttonDemos },
  { doc: buttonGroup, demos: buttonGroupDemos },
  { doc: toggle, demos: toggleDemos },
  { doc: toggleGroup, demos: toggleGroupDemos },
  { doc: toolbar, demos: toolbarDemos },
  { doc: field, demos: fieldDemos },
  { doc: input, demos: inputDemos },
  { doc: textarea, demos: textareaDemos },
  { doc: numberField, demos: numberFieldDemos },
  { doc: select, demos: selectDemos },
  { doc: combobox, demos: comboboxDemos },
  { doc: checkbox, demos: checkboxDemos },
  { doc: radio, demos: radioDemos },
  { doc: switchDoc, demos: switchDemos },
  { doc: slider, demos: sliderDemos },
  { doc: swatch, demos: swatchDemos },
  { doc: nav, demos: navDemos },
  { doc: tabs, demos: tabsDemos },
  { doc: breadcrumb, demos: breadcrumbDemos },
  { doc: pagination, demos: paginationDemos },
  { doc: menu, demos: menuDemos },
  { doc: contextMenu, demos: contextMenuDemos },
  { doc: menubar, demos: menubarDemos },
  { doc: tree, demos: treeDemos },
  { doc: dialog, demos: dialogDemos },
  { doc: alertDialog, demos: alertDialogDemos },
  { doc: popover, demos: popoverDemos },
  { doc: tooltip, demos: tooltipDemos },
  { doc: toast, demos: toastDemos },
  { doc: text, demos: textDemos },
  { doc: heading, demos: headingDemos },
  { doc: badge, demos: badgeDemos },
  { doc: kbd, demos: kbdDemos },
  { doc: avatar, demos: avatarDemos },
  { doc: card, demos: cardDemos },
  { doc: table, demos: tableDemos },
  { doc: code, demos: codeDemos },
  { doc: separator, demos: separatorDemos },
  { doc: alert, demos: alertDemos },
  { doc: progress, demos: progressDemos },
  { doc: progressRing, demos: progressRingDemos },
  { doc: spinner, demos: spinnerDemos },
  { doc: skeleton, demos: skeletonDemos },
  { doc: emptyState, demos: emptyStateDemos },
  { doc: accordion, demos: accordionDemos },
  { doc: scrollArea, demos: scrollAreaDemos },
  { doc: splitter, demos: splitterDemos },
  { doc: choiceCard, demos: choiceCardDemos },
  { doc: otpField, demos: otpFieldDemos },
  { doc: tagField, demos: tagFieldDemos },
  { doc: dropzone, demos: dropzoneDemos },
  { doc: calendar, demos: calendarDemos },
  { doc: dateField, demos: dateFieldDemos },
  { doc: colorPicker, demos: colorPickerDemos },
  { doc: sheet, demos: sheetDemos },
  { doc: previewCard, demos: previewCardDemos },
  { doc: command, demos: commandDemos },
  { doc: stepper, demos: stepperDemos },
  { doc: link, demos: linkDemos },
  { doc: actionButton, demos: actionButtonDemos },
  { doc: item, demos: itemDemos },
  { doc: leaves, demos: leavesDemos },
  { doc: meter, demos: meterDemos },
  { doc: rating, demos: ratingDemos },
  { doc: navigationMenu, demos: navigationMenuDemos },
  { doc: carousel, demos: carouselDemos },
  { doc: listbox, demos: listboxDemos },
  { doc: searchField, demos: searchFieldDemos },
  { doc: passwordField, demos: passwordFieldDemos },
  { doc: durationField, demos: durationFieldDemos },
  { doc: linkField, demos: linkFieldDemos },
  { doc: inlineEdit, demos: inlineEditDemos },
  { doc: shortcutField, demos: shortcutFieldDemos },
  { doc: chipGroup, demos: chipGroupDemos },
  { doc: cycleButton, demos: cycleButtonDemos },
  { doc: selectionBar, demos: selectionBarDemos },
  { doc: sidebar, demos: sidebarDemos },

  { doc: sortableList, demos: sortableListDemos },
  { doc: statusDot, demos: statusDotDemos },
  { doc: picture, demos: pictureDemos },
  { doc: stat, demos: statDemos },
  { doc: counter, demos: counterDemos },
  { doc: descriptionList, demos: descriptionListDemos },
  { doc: expandableText, demos: expandableTextDemos },
  { doc: imageCompare, demos: imageCompareDemos },
  { doc: banner, demos: bannerDemos },
  { doc: bento, demos: bentoDemos },
]

export const PAGES: readonly Page[] = ALL_PAGES.filter(({ doc }) => doc.summary !== '')

const GUIDES: SidebarGroup = {
  label: 'Get started',
  items: [
    { href: '/docs', title: 'Introduction' },
    { href: '/docs/installation', title: 'Installation' },
    { href: '/docs/theming', title: 'Theming' },
    { href: '/docs/sliding', title: 'Sliding' },
    { href: '/docs/mcp', title: 'AI and MCP' },
    { href: '/docs/inspiration', title: 'Inspiration' },
    { href: '/docs/logo', title: 'Logo' },

    { href: '/docs/changelog', title: 'Changelog' },
  ],
}

const PILLAR_PAGES: SidebarGroup = {
  label: 'Pillars',
  items: [
    { href: '/docs/pillars', title: 'Nine pillars' },
    ...PILLARS.filter(({ ready }) => ready).map(({ name, title }) => ({ href: `/docs/pillars/${name}`, title })),
  ],
}

export const SIDEBAR: readonly SidebarGroup[] = [
  GUIDES,
  PILLAR_PAGES,
  ...GROUPS.map((group) => ({
    label: group,
    items: PAGES.filter(({ doc }) => doc.group === group).map(({ doc }) => ({ href: `/components/${doc.name}`, title: doc.title })),
  })).filter(({ items }) => items.length > 0),
]
