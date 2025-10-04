import React from 'react'

const UploadedIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12Z"
			fill="#273AF4"
			stroke="#273AF4"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path
			d="M10 12.272L11.5784 13.9255C11.6732 14.0248 11.8269 14.0248 11.9218 13.9255L14.7143 11"
			stroke="white"
			strokeLinecap="round"
		/>
	</svg>
)

export default UploadedIcon
