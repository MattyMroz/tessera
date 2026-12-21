'use client'

import { Breadcrumb, BREADCRUMB_VARIANTS, BreadcrumbItem } from '@mattymroz/tessera/breadcrumb'
import House from 'lucide-react/icons/house'
import { useId } from 'react'
import { Edge, LONG } from '../edge'

const FOLDERS = Array.from({ length: 12 }, (_, index) => `Folder ${index + 1}`)

function Paths() {
  const id = useId()
  return (
    <>
      <Breadcrumb size="xs" aria-label={`One level ${id}`} moreLabel="Levels in between">
        <BreadcrumbItem>A</BreadcrumbItem>
      </Breadcrumb>
      <Breadcrumb size="xs" separator="slash" aria-label={`One character ${id}`} moreLabel="Levels in between">
        <BreadcrumbItem href="#a">A</BreadcrumbItem>
        <BreadcrumbItem href="#b">B</BreadcrumbItem>
        <BreadcrumbItem>C</BreadcrumbItem>
      </Breadcrumb>
      {BREADCRUMB_VARIANTS.map((variant) => (
        <Breadcrumb key={variant} size="xl" variant={variant} aria-label={`Long names, ${variant} ${id}`} moreLabel="Levels in between">
          <BreadcrumbItem href="#home" icon={<House />}>
            {LONG}
          </BreadcrumbItem>
          <BreadcrumbItem href="#a">A</BreadcrumbItem>
          <BreadcrumbItem>{LONG}</BreadcrumbItem>
        </Breadcrumb>
      ))}
      {BREADCRUMB_VARIANTS.map((variant) => (
        <Breadcrumb key={variant} variant={variant} aria-label={`Many levels, ${variant} ${id}`} moreLabel="Levels in between">
          {FOLDERS.map((folder) => (
            <BreadcrumbItem key={folder} onClick={() => undefined}>
              {folder}
            </BreadcrumbItem>
          ))}
          <BreadcrumbItem>{LONG}</BreadcrumbItem>
        </Breadcrumb>
      ))}
    </>
  )
}

export function BreadcrumbEdge() {
  return (
    <Edge data-edge-component="breadcrumb" title="Breadcrumb">
      <Paths />
    </Edge>
  )
}
