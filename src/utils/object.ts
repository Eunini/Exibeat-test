type Filters = Record<string, unknown>

export function sanitizeFilters(filters: Filters): Filters {
  const sanitized: Filters = {}

  for (const key in filters) {
    const value = filters[key]

    if (
      value === null ||
      value === undefined ||
      (typeof value === 'string' && value.trim() === '') ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === 'number' && isNaN(value))
    ) {
      continue
    }

    sanitized[key] = value
  }

  return sanitized
}
