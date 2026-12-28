import { createFileRoute } from '@tanstack/react-router'
import { DailyPage } from '../components/DailyPage'
import { getDaily } from '../daily.functions'

export const Route = createFileRoute('/quote')({
  loader: () => getDaily(),
  component: () => <DailyPage {...Route.useLoaderData()} showBirth={false} />,
})
