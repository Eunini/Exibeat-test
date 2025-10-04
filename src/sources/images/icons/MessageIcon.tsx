import React from 'react'

const MessageIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={props.width || 20}
        height={props.height || 18}
        viewBox="0 0 20 18"
        fill="none"
        {...props}
    >
        <path d="M4.57861 1.93848C3.05528 1.93858 1.75357 3.16289 1.75342 4.73242V9.86621C1.75342 11.4182 3.03716 12.6435 4.57861 12.6436H4.8999L4.7749 14.1172L4.61279 16.0352L6.27588 15.0654L10.397 12.6611H15.4604C16.9902 12.6609 18.2669 11.4301 18.2671 9.88477V5.73242H18.2856V4.73242C18.2855 3.19979 17.0209 1.93848 15.478 1.93848H4.57861Z"
            fill="white"
            stroke="white"
            strokeWidth="2" />
    </svg>
)

export default MessageIcon
