'use client'

import { PropsWithChildren } from 'react'
import { SWRConfig } from 'swr'

// Global SWR configuration to prevent unwanted revalidations
const SWRProvider = ({ children }: PropsWithChildren) => {
    return (
        <SWRConfig
            value={{
                // Disable revalidation on window focus by default
                revalidateOnFocus: false,
                // Disable revalidation on reconnect by default
                revalidateOnReconnect: false,
                // Keep the cache fresh but don't be too aggressive
                dedupingInterval: 2000,
                // Reduce error retry attempts to avoid excessive requests
                errorRetryCount: 1,
                // Retry interval - start with 5 seconds
                errorRetryInterval: 5000,
                // Keep cached data for 5 minutes when component unmounts
                provider: () => {
                    const map = new Map()
                    // Add cache persistence logic if needed
                    return map
                }
            }}
        >
            {children}
        </SWRConfig>
    )
}

export default SWRProvider
