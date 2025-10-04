import React from 'react'

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="10"
		height="10"
		viewBox="0 0 10 10"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M5 0.5V9.5M9.5 4.99996H5C5 4.99996 2.25736 4.99996 0.5 4.99996"
			stroke="black"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
)

export default PlusIcon
