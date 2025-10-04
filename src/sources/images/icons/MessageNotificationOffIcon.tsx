import React from 'react'

const MessageNotificationOffIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => (
    <svg
        width={props.width || 32}
        height={props.height || 22}
        viewBox="0 0 32 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M4.12988 4C2.44068 4 1 5.35821 1 7.09375V13.083C1.00006 14.7978 2.41968 16.1553 4.12988 16.1553H4.68652L4.52441 18.0557L4.3623 19.9736L6.02539 19.0039L10.875 16.1758H16.8242C18.5199 16.1758 19.9326 14.812 19.9326 13.1035V8.09375H19.9541V7.09375C19.9541 5.39827 18.5542 4.0002 16.8457 4H4.12988Z" fill="white" stroke="white" strokeWidth="2" />
    </svg>

)

export default MessageNotificationOffIcon
