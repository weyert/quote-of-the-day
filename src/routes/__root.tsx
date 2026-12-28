import type { ReactNode } from 'react'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-serif-4/latin-700.css'
import '../styles/globals.css'
import { CSPostHogProvider } from '../components/PostHogProvider'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { title: 'Quote of the Day' },
      {
        name: 'description',
        content: 'A random moment from history, plus an event and a birth from this day in the past.',
      },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  notFoundComponent: () => "Couldn't find requested resource",
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-page text-body selection:bg-accent selection:text-page">
        <CSPostHogProvider>{children}</CSPostHogProvider>
        <Scripts />
      </body>
    </html>
  )
}
