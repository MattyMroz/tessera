import '@mattymroz/tessera/tessera.css'
import { Tessera } from '@mattymroz/tessera/tessera'
import { ThemeScript } from '@mattymroz/tessera/theme/theme-script'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Frame } from '../site/frame/frame'
import { listPages } from '../site/frame/pages'

export const metadata: Metadata = { title: 'Tessera', other: { 'darkreader-lock': 'true' } }

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <Tessera toastLabel="Messages">
          <Frame pages={listPages()}>{children}</Frame>
        </Tessera>
      </body>
    </html>
  )
}
