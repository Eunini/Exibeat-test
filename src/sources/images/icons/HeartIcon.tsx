import React from 'react'

const MessageBoxIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="12"
		height="10"
		viewBox="0 0 12 10"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M5.99902 1.42969C7.04582 0.347101 8.77037 0.144172 9.9541 1.16895C11.236 2.28045 11.3385 4.23731 10.2676 5.48633L10.1602 5.60449L6.75977 9.17188H6.75879C6.36807 9.5815 5.74062 9.60753 5.32031 9.24902L5.23926 9.17188L1.83789 5.60449C0.656709 4.36399 0.722838 2.31618 2.0459 1.16895H2.04688C3.22987 0.144996 4.95356 0.347806 5.99902 1.42969Z"
			stroke="black"
		/>
	</svg>
)

export default MessageBoxIcon
