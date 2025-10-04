'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import Footer from '@/components/Footer'

export default function ConditionalFooter() {
    const pathname = usePathname()
    const shouldHideFooter = pathname.includes('/messages')

    if (shouldHideFooter) {
        return null
    }

    return <Footer />
}
