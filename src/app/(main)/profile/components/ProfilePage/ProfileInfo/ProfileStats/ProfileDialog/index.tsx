'use client'

import React from 'react'
import { Button } from '@/components/ui/button'

interface ProfieDialogProps {
	edit: boolean
	triggerText?: string
	modalTitle?: string
	className?: string
}

// Simplified for candidate test - profile editing removed
const ProfieDialog = React.memo(
	({
		className,
		triggerText = 'Edit your profile',
	}: ProfieDialogProps) => {
		return (
			<Button
				variant="accent"
				size="sm"
				className={className}
				disabled
				title="Profile editing disabled in candidate test"
			>
				{triggerText}
			</Button>
		)
	}
)

ProfieDialog.displayName = 'ProfieDialog'

export default ProfieDialog
