import { createFileRoute } from '@tanstack/react-router'
import { randomOnThisDay } from '../../server/onThisDay'

export const Route = createFileRoute('/api/randomBirth')({
  server: {
    handlers: {
      GET: async () => Response.json(await randomOnThisDay('births')),
    },
  },
})
