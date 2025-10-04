import React from 'react'

// Removed nested RootLayout to prevent double layout rendering

export default async function Layout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<>
			<div className="fixed inset-0 -z-50 bg-grey-light" />
			{children}
		</>
	)
}
