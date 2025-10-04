import React from 'react'

const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="8"
		height="6"
		viewBox="0 0 8 6"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M1 2.69593L3.00884 4.90065C3.12952 5.03312 3.3252 5.03312 3.4459 4.90066L7 1"
			stroke="white"
			strokeWidth="1.5"
			strokeLinecap="round"
		/>
	</svg>
)

export default CheckIcon
