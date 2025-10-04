import { GENRES, MOODS } from '@/constants'

export function formatGenres(genres: string[] | null | undefined = [], inbox: boolean): string {
	if (!genres || !Array.isArray(genres) || genres.length === 0) return 'All genre'
	if (inbox && genres[0] === 'none') return 'All genre'
	return genres.map(g => GENRES[g as keyof typeof GENRES] || g).filter(Boolean).join(', ')
}

export function formatMoods(moods: string[] | null | undefined = [], inbox: boolean): string {
	if (!moods || !Array.isArray(moods) || moods.length === 0) return ' All mood'
	if (inbox && moods[0] === 'none') return 'All mood'
	return moods.map(m => MOODS[m as keyof typeof MOODS] || m).filter(Boolean).join(', ')
}

export function formatBPM(bpm: number | number[] | undefined, inbox: boolean): string {
  // Handle "All" cases for inbox
  if (inbox) {
    if (bpm === undefined || bpm === null) {
      return 'All bpm';
    }
    if ((typeof bpm === 'number' && bpm === 0) ||
        (Array.isArray(bpm) && bpm.length === 1 && bpm[0] === 0)) {
      return 'All bpm';
    }
  }
  
  // Handle regular cases
  if (Array.isArray(bpm)) return bpm.join('-')
  if (typeof bpm === 'number') return bpm.toString()
  return ''
}
export function formatTitle(array: string[] | number[] | null | undefined, joinBy: string): string {
	if (!array || !Array.isArray(array)) return ''
	return array.filter(Boolean).join(joinBy)
}
