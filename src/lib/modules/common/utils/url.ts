export function extractTrackFromUrl(pathname: string) {
	const segments = pathname.split('/').filter(Boolean)
	if (segments.length >= 2) {
		const rawTitle = segments[1]
		return rawTitle
			.split('-')
			.map(word => word.toUpperCase())
			.join(' ')
	}
}

export async function getReferenceLinkTitle(url?: string): Promise<string | undefined | null> {
  if (!url) return null
  try {
    const res  = await fetch(url)
    const html = await res.text()
    const match = html.match(/<title>(.*?)<\/title>/i)
    return match ? match[1] : null
  } catch (err) {
    console.error('getReferenceLinkTitle error:', err)
    return extractTrackFromUrl(url) 
  }
}