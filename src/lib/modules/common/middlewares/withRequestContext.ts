export const withRequestContext = async <T>(req: Request, context: { params: Promise<T> }
) => {

  const query = Object.fromEntries(new URL(req.url).searchParams.entries())

  let body: T | undefined = undefined
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    try {
      body = await req.json()
    } catch {
      console.log('no body')
    }
  }
  const params = await context?.params

  return {
    query,
    body: body ?? {},
    params,
  }
}