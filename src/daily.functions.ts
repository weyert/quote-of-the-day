import { createServerFn } from '@tanstack/react-start'
import { randomOnThisDay } from './server/onThisDay'
import { randomQuote } from './server/randomQuote'

export const getDaily = createServerFn().handler(async () => {
  const [dailyFact, birth] = await Promise.all([randomOnThisDay('events'), randomOnThisDay('births')])
  return { quote: randomQuote(), dailyFact, birth }
})
