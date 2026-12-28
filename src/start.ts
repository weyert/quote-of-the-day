import { createCsrfMiddleware, createMiddleware, createStart } from '@tanstack/react-start'

const redirectToMainDomain = createMiddleware().server(({ request, next }) => {
  const url = new URL(request.url)
  if (url.hostname !== 'qotd.bowerytree.co') return next()
  return new Response(null, {
    status: 301,
    headers: { location: `https://qotd.youcanlearn.it${url.pathname}${url.search}` },
  })
})

export const startInstance = createStart(() => ({
  requestMiddleware: [
    redirectToMainDomain,
    // A custom start file replaces the CSRF check Start installs by default
    createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === 'serverFn' }),
  ],
}))
