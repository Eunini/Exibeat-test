'use client'

import { Button } from '@/components/ui/button'
import { getPreviousPath, getNavigableBackPath } from '@/utils/history'
import { Route } from '@/utils/routes'
import { useRouter, usePathname } from 'next/navigation'

type BackButtonProps = {
    className?: string
    fallback?: string
    preferCustomHistory?: boolean
}

export default function BackButton({
    className,
    fallback,
    preferCustomHistory = false
}: BackButtonProps) {
    const router = useRouter()
    const pathname = usePathname()

    const handleBack = () => {
        if (preferCustomHistory) {
            const navigablePath = getNavigableBackPath(pathname)
            if (navigablePath) {
                router.push(navigablePath)
                return
            }

            const previousPath = getPreviousPath()
            if (previousPath && previousPath !== pathname && !wouldCauseLoop(previousPath, pathname)) {
                router.push(previousPath)
                return
            }
        }

        if (window.history.length > 1) {
            const navigablePath = getNavigableBackPath(pathname)
            if (navigablePath === pathname || !navigablePath) {
                router.push(fallback ?? getSmartFallback(pathname))
            } else {
                if (preferCustomHistory && wouldCauseLoop(navigablePath, pathname)) {
                    router.push(fallback ?? getSmartFallback(pathname))
                } else {
                    router.back()
                }
            }
        } else {
            router.push(fallback ?? getSmartFallback(pathname))
        }
    }

    return (
        <Button variant="link" className={`text-[12px] ${className ?? ''}`} onClick={handleBack}>
            back
        </Button>
    )
}

function wouldCauseLoop(targetPath: string, currentPath: string): boolean {
    const getPageType = (path: string) => {
        if (path.includes('/messages')) return 'messages'
        if (path.includes('/submission/')) return 'submission'
        if (path.includes('/playlists/')) return 'playlist'
        if (path.includes('/profile/')) return 'profile'
        return 'other'
    }

    const targetType = getPageType(targetPath)
    const currentType = getPageType(currentPath)

    return (targetType === 'messages' && currentType === 'submission') ||
        (targetType === 'submission' && currentType === 'messages')
}

function getSmartFallback(currentPath: string): string {
    if (currentPath.includes('/submission/')) {
        return Route.PROFILE
    }

    if (currentPath.includes('/playlists/')) {
        return Route.PROFILE
    }

    if (currentPath.includes('/profile/')) {
        return Route.HOME
    }

    if (currentPath.includes('/messages')) {
        return Route.PROFILE
    }

    return Route.HOME
} 