import { createFileRoute } from '@tanstack/react-router'
import { randomQuote } from '../../server/randomQuote'

export const Route = createFileRoute('/api/randomQuote')({
  server: {
    handlers: {
      GET: ({ request }) => Response.json(randomQuote(new URL(request.url).searchParams.get('author'))),
    },
  },
})
