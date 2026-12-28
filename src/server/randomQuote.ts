import allQuotes from '../../facts.json'
import { parse, format } from 'date-fns'

export function randomQuote(author?: string | null) {
  let quotes = allQuotes

  if (author) {
    quotes = quotes.filter((quote) => quote.author?.toLowerCase().includes(author.toLowerCase()))
  }

  if (!quotes.length) {
    quotes = allQuotes.filter((quote) => quote.author === null)
  }

  const quote = quotes[Math.floor(Math.random() * quotes.length)]

  const quoteDate = quote.date.substr(1)
  const isCompleteDate = quote.date.includes('/')
  // Every date in facts.json is BC, marked by its leading minus
  const formattedDate = isCompleteDate
    ? format(parse(quoteDate, 'yyyy/MM/dd', new Date()), "d MMMM y 'BC'")
    : `${quoteDate} BC`
  return {
    date: formattedDate,
    content: quote.description,
    category: quote.category1,
    country: quote.category2,
    author: `${formattedDate}, ${quote.category2}, ${quote.category1}`,
  }
}
