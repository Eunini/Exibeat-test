'use client'

import { UserRole } from '@/models/user'
import { createContext, useContext, useState, ReactNode } from 'react'

interface ProfileViewContextType {
    viewingRole: UserRole | null
    setViewingRole: (role: UserRole | null) => void
    setViewingRoleForUser: (role: UserRole | null, userId: string) => void
    getStoredViewingRole: (userId: string) => UserRole | null
    isViewingOtherUser: boolean
    setIsViewingOtherUser: (isOther: boolean) => void
}

const ProfileViewContext = createContext<ProfileViewContextType | undefined>(undefined)

export function ProfileViewProvider({ children }: { children: ReactNode }) {
    const [viewingRole, setViewingRole] = useState<UserRole | null>(null)
    const [isViewingOtherUser, setIsViewingOtherUser] = useState(false)

    const setViewingRoleForUser = (role: UserRole | null, userId: string) => {
        setViewingRole(role)

        if (typeof window !== 'undefined' && userId) {
            try {
                if (role) {
                    localStorage.setItem(`profile.viewingRole.${userId}`, role)
                } else {
                    localStorage.removeItem(`profile.viewingRole.${userId}`)
                }
            } catch (e) {
                console.warn('Could not save viewing role to localStorage', e)
            }
        }
    }

    const getStoredViewingRole = (userId: string): UserRole | null => {
        if (typeof window !== 'undefined' && userId) {
            try {
                const stored = localStorage.getItem(`profile.viewingRole.${userId}`)
                return stored as UserRole | null
            } catch (e) {
                console.warn('Could not read viewing role from localStorage', e)
            }
        }
        return null
    }

    return (
        <ProfileViewContext.Provider value={{
            viewingRole,
            setViewingRole,
            setViewingRoleForUser,
            getStoredViewingRole,
            isViewingOtherUser,
            setIsViewingOtherUser,
        }}>
            {children}
        </ProfileViewContext.Provider>
    )
}

export function useProfileView() {
    const context = useContext(ProfileViewContext)
    if (context === undefined) {
        throw new Error('useProfileView must be used within a ProfileViewProvider')
    }
    return context
}
