import React from 'react'

const MessageBoxIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="10"
		height="10"
		viewBox="0 0 10 10"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M5 0.5C7.48528 0.5 9.5 2.51472 9.5 5C9.5 7.48528 7.48528 9.5 5 9.5C2.51472 9.5 0.5 7.48528 0.5 5C0.5 2.51472 2.51472 0.5 5 0.5Z"
			fill="black"
			stroke="black"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path
			d="M3.12061 4.77195L4.45983 6.42549C4.54029 6.52484 4.67074 6.52484 4.75121 6.4255L7.12061 3.5"
			stroke="white"
			strokeLinecap="round"
		/>
	</svg>
)

export default MessageBoxIcon
