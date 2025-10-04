import React from 'react'

const CrossIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="7"
		height="7"
		viewBox="0 0 9 10"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M8 1.5L1 8.5M1 1.5L8 8.5"
			stroke="black"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
)

export default CrossIcon
