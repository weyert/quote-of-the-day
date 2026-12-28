import allQuotes from '../../facts.json'
import { parse, format } from 'date-fns'

export function randomQuote(author?: string | null) {
  let quotes = allQuotes

  if (author) {
    quotes = quotes.filter((quote) => quote.author?.toLowerCase().includes(author.toLowerCase()))
  } else if (Math.random() < 0.2) {
    // Few entries cover Korean history, so give it extra visits
    quotes = quotes.filter((quote) => quote.category2?.includes('Korea'))
  }

  if (!quotes.length) {
    quotes = allQuotes.filter((quote) => quote.author === null)
  }

  const quote = quotes[Math.floor(Math.random() * quotes.length)]

  // A leading minus marks a BC date
  const isBC = quote.date.startsWith('-')
  const quoteDate = quote.date.substr(isBC ? 1 : 0)
  const isCompleteDate = quote.date.includes('/')
  const formattedDate =
    (isCompleteDate ? format(parse(quoteDate, 'yyyy/MM/dd', new Date()), 'd MMMM y') : quoteDate) + (isBC ? ' BC' : '')
  return {
    date: formattedDate,
    content: quote.description,
    category: quote.category1,
    country: quote.category2,
    author: `${formattedDate}, ${quote.category2}, ${quote.category1}`,
  }
}
