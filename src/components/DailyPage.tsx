import type { getDaily } from '../daily.functions'
import { UsageTracker } from './UsageTracker'

type DailyPageProps = Awaited<ReturnType<typeof getDaily>> & { showBirth?: boolean }

export function DailyPage({ quote, dailyFact, birth, showBirth = true }: DailyPageProps) {
  const [name, ...about] = birth?.description.split(', ') ?? []
  const quoteSize =
    quote.content.length > 280 ? 'text-[clamp(1.25rem,2.5vw,1.5rem)]' : 'text-[clamp(1.75rem,4vw,2.5rem)]'

  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col justify-center gap-12 px-6 py-12 sm:px-16">
      <div>
        <h1 className="mb-6 text-lg text-byline">Quote of the day</h1>
        <blockquote className={`quote relative text-pretty font-serif leading-snug ${quoteSize}`}>
          {quote.content}
        </blockquote>
        <p className="mt-5 text-lg text-byline">{[quote.country, quote.date].filter(Boolean).join(' · ')}</p>
      </div>
      {(dailyFact || (birth && showBirth)) && (
        <div className="grid gap-10 border-t-2 border-accent pt-8 sm:grid-cols-2">
          {dailyFact && (
            <section>
              <h2 className="mb-2 text-lg text-byline">Today in {dailyFact.year}</h2>
              <p className="text-pretty font-serif text-xl">{dailyFact.description}</p>
            </section>
          )}
          {birth && showBirth && (
            <section>
              <h2 className="mb-2 text-lg text-byline">Born today in {birth.year}</h2>
              <p className="font-serif text-xl">{name}</p>
              <p className="text-lg text-byline">{about.join(', ')}</p>
            </section>
          )}
        </div>
      )}
      <UsageTracker
        usageFacts={{ quoteYear: quote.date, factYear: dailyFact?.year, birthYear: birth?.year }}
      />
    </main>
  )
}
