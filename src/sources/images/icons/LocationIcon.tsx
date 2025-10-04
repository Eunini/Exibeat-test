import React from 'react'

const LocationIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
	<svg
		width="10"
		height="14"
		viewBox="0 0 10 14"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path
			d="M4.34811 13.7175C0.680733 7.95788 0 7.36676 0 5.25C0 2.3505 2.16969 0 4.84615 0C7.52262 0 9.69231 2.3505 9.69231 5.25C9.69231 7.36676 9.01157 7.95788 5.3442 13.7175C5.10353 14.0942 4.58875 14.0941 4.34811 13.7175ZM4.84615 7.4375C5.96135 7.4375 6.86538 6.45813 6.86538 5.25C6.86538 4.04187 5.96135 3.0625 4.84615 3.0625C3.73096 3.0625 2.82692 4.04187 2.82692 5.25C2.82692 6.45813 3.73096 7.4375 4.84615 7.4375Z"
			fill="white"
		/>
	</svg>
)

export default LocationIcon
