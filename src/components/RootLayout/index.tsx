import React from 'react'

import Header from '@/components/Header'
import Providers from '@/components/Providers'
import '@/sources/styles/globals.css'

export default async function RootLayout({
  children,
  hiddenHeader = false,
}: Readonly<{
  children: React.ReactNode
  hiddenHeader?: boolean
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {!hiddenHeader && <Header />}
          {children}
        </Providers>
      </body>
    </html>
  )
}
