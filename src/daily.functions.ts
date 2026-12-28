import { createServerFn } from '@tanstack/react-start'
import { randomOnThisDay } from './server/onThisDay'
import { randomQuote } from './server/randomQuote'

export const getDaily = createServerFn().handler(async () => {
  const [dailyFact, birth] = await Promise.all(
    (['events', 'births'] as const).map((kind) =>
      randomOnThisDay(kind).catch((error) => {
        console.error(error)
        return undefined
      }),
    ),
  )
  return { quote: randomQuote(), dailyFact, birth }
})
