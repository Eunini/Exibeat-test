import qs from 'query-string'

export function buildQuery(filters?: object) {
	if (!filters) return ''
	const query = qs.stringify(filters, { skipEmptyString: true, arrayFormat: 'comma' })
	return query.length ? `?${query}` : ''
}
