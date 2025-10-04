import React from 'react'

const MessageBoxIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="10"
		height="9"
		viewBox="0 0 10 9"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M2.00488 0.5C1.20873 0.500048 0.5 1.12353 0.5 1.95605V4.69043C0.5 5.51352 1.1988 6.13765 2.00488 6.1377H2.23535L2.16406 6.95605L2.08105 7.90234L2.90723 7.43555L5.19141 6.14648H7.99512C8.79457 6.14644 9.49023 5.52013 9.49023 4.7002V2.45605H9.5V1.95605C9.5 1.14239 8.81096 0.5 8.00488 0.5H2.00488Z"
			stroke="black"
		/>
	</svg>
)

export default MessageBoxIcon
