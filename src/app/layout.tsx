import React from 'react'
import Header from '@/components/Header'
import '@/sources/styles/globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Exibeat - Candidate Test',
    description: 'Simplified app shell',
}

export default function RootAppLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body>
                <Header />
                {children}
            </body>
        </html>
    )
}


