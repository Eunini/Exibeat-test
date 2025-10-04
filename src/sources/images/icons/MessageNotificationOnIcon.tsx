import React from 'react'

const MessageNotificationOnIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
    <svg
        width={props.width || 32}
        height={props.height || 22}
        viewBox="0 0 32 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M4.12988 4C2.44068 4 1 5.35821 1 7.09375V13.083C1.00006 14.7978 2.41968 16.1553 4.12988 16.1553H4.68652L4.52441 18.0557L4.3623 19.9736L6.02539 19.0039L10.875 16.1758H16.8242C18.5199 16.1758 19.9326 14.812 19.9326 13.1035V8.09375H19.9541V7.09375C19.9541 5.39827 18.5542 4.0002 16.8457 4H4.12988Z" fill="white" stroke="white" strokeWidth="2" />
        <g clipPath="url(#clip0_3296_29025)">
            <path d="M32 5.5C32 8.26142 29.7614 10.5 27 10.5C24.2386 10.5 22 8.26142 22 5.5C22 2.73858 24.2386 0.5 27 0.5C29.7614 0.5 32 2.73858 32 5.5Z" fill="#5BF12F" />
        </g>
        <defs>
            <clipPath id="clip0_3296_29025">
                <rect width="10" height="11" fill="white" transform="translate(22)" />
            </clipPath>
        </defs>
    </svg>


)

export default MessageNotificationOnIcon
