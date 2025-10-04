export function getHighResGooglePhoto(url: string): string {
	if(!url) return url
	return url.replace(/=s\d+-c$/, '').replace(/\?.*$/, '')
}