import { SelectFiledOption } from '@/components/ui/select'

export function getOptions(list: SelectFiledOption[], selected: string[], limit: number) {
	if (!selected) {
		throw new Error('selected is required: ' + selected)
	}

	return list.map(({ value, label }) => ({
		label,
		value,
		props: { disabled: selected?.length >= limit && !selected?.includes(value) },
	}))
}
