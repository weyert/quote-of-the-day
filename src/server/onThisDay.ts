import { defineCachedFunction } from 'nitro/cache'

type Kind = 'events' | 'births'
type Entry = { year: string; description: string }

const getEntries = defineCachedFunction(
  async (kind: Kind, month: number, date: number) => {
    const response = await fetch(`https://byabbe.se/on-this-day/${month}/${date}/${kind}.json`, {
      signal: AbortSignal.timeout(5000),
    })
    // Throwing keeps failed responses out of the cache
    if (!response.ok) throw new Error(`byabbe.se responded with ${response.status}`)
    const body: Record<Kind, Entry[]> = await response.json()
    return body[kind].filter((entry) => Number.parseInt(entry.year, 10) <= 1800)
  },
  { name: 'onThisDay', maxAge: 60 * 60 * 24, getKey: (...args) => args.join('-') },
)

export async function randomOnThisDay(kind: Kind) {
  const today = new Date()
  const entries = await getEntries(kind, today.getMonth() + 1, today.getDate())
  return entries[Math.floor(Math.random() * entries.length)]
}
