import './globals.css'
import { ConfirmHost } from '@mattymroz/tessera/alert-dialog'
import { ThemeScript } from '@mattymroz/tessera/theme/theme-script'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: { default: 'Tessera', template: '%s · Tessera' },
  description: 'React components that already fit together.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript theme={mangashift} />
      </head>
      <body data-recipe="surface" data-variant="page" className="min-h-dvh">
        {children}
        <ConfirmHost />
      </body>
    </html>
  )
}
