export function splitStrigns(input: string, delimiter: string): string[] | undefined {
  if (typeof input !== 'string' || typeof delimiter !== 'string') {
   return []
  }

  return input
    .split(delimiter)
    .map(item => item.trim())
    .filter(Boolean);
}