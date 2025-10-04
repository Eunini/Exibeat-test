'use client'

import React, { PropsWithChildren } from 'react'

// Minimal Providers for candidate test – no SWR, no session
const Providers: React.FC<PropsWithChildren> = ({ children }) => {
	return <>{children}</>
}

export default Providers
