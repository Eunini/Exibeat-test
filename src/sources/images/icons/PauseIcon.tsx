import React from 'react'

const PauseIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="16"
		height="16"
		viewBox="0 0 16 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path d="M3 14H6.33333V2H3V14ZM9.66667 2V14H13V2H9.66667Z" fill="black" />
	</svg>
)

export default PauseIcon
