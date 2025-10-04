"use client"

import { useEffect, useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'

import useMessagesStore from '@/store/messages'
import useUserStore from '@/store/user'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, X } from 'lucide-react'
import ConversationView from '@/app/(main)/messages/components/ConversationView'
import ConversationItem from '@/app/(main)/messages/components/ConverstaionItem'
import { Route } from '@/utils/routes'
import { MOCK_CONVERSATIONS } from '@/lib/mockData'

export default function MessagesPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [isConversationInitialized, setIsConversationInitialized] = useState(false)
    const router = useRouter()
    const user = useUserStore(state => state.user)
    const {
        conversations,
        setConversations,
        selectedConversationUserId,
        setSelectedConversationUserId,
        setNewMessageModalOpen,
    } = useMessagesStore()

    useEffect(() => {
        setConversations(MOCK_CONVERSATIONS as any)
    }, [setConversations])

    const handleConversationSelect = useCallback((userId: string) => {
        if (selectedConversationUserId === userId) return
        setSelectedConversationUserId(userId)
        if (typeof window !== 'undefined') {
            try { sessionStorage.setItem('messages.selectedConversation', userId) } catch { }
        }
    }, [selectedConversationUserId, setSelectedConversationUserId])

    const didInitRef = useRef(false)
    useEffect(() => {
        if (didInitRef.current) return
        if (conversations.length > 0 && !isConversationInitialized) {
            let selectedUserId: string | null = null
            if (typeof window !== 'undefined') {
                try {
                    const stored = sessionStorage.getItem('messages.selectedConversation')
                    if (stored) {
                        const conversationExists = conversations.some((conv: any) => {
                            const otherUserId = conv.participants.find((p: string) => p !== user?._id)
                            return otherUserId === stored
                        })
                        if (conversationExists) selectedUserId = stored
                    }
                } catch { }
            }
            if (!selectedUserId) {
                const firstConversation = conversations[0]
                if (firstConversation && Array.isArray(firstConversation.participants)) {
                    const otherUserId = firstConversation.participants.find((p: string) => p !== user?._id)
                    if (otherUserId) selectedUserId = otherUserId
                }
            }
            if (selectedUserId) {
                setSelectedConversationUserId(selectedUserId)
                if (typeof window !== 'undefined') {
                    try { sessionStorage.setItem('messages.selectedConversation', selectedUserId) } catch { }
                }
            }
            setIsConversationInitialized(true)
            didInitRef.current = true
        }
    }, [conversations, user?._id, isConversationInitialized, setSelectedConversationUserId])

    const filteredConversations = conversations.filter((conv: any) => {
        if (!searchQuery) return true
        if (!conv.lastMessage || !conv.lastMessage.sender || !conv.lastMessage.receiver) return false
        const otherUser = conv.lastMessage.sender._id === user?._id ? conv.lastMessage.receiver : conv.lastMessage.sender
        if (!otherUser || !otherUser.name) return false
        return otherUser.name.toLowerCase().includes(searchQuery.toLowerCase())
    })

    return (
        <div className="flex h-[calc(100vh-64px)] bg-gray-50 mt-16">
            <div className="w-2/6 bg-white border-r border-gray-200 flex flex-col shadow-sm h-full">
                <div>
                    <div className="flex items-center justify-between px-4" style={{ height: '56px' }}>
                        <div className="flex-1">
                            <Button
                                size="sm"
                                variant="link"
                                className="text-[12px] text-black p-0"
                                onClick={() => router.push(Route.PROFILE)}
                            >
                                back
                            </Button>
                        </div>
                        <div className="flex-1 text-center">
                            <h1 className="font-semibold text-[#273AF4] text-[14px]">Messages</h1>
                        </div>
                        <div className="flex-1 flex justify-end">
                            <Button
                                size="sm"
                                variant="link"
                                className="text-[12px] text-black p-0"
                                onClick={() => setNewMessageModalOpen(true)}
                            >
                                New message
                            </Button>
                        </div>
                    </div>

                    <div className="relative px-4 flex justify-center items-center border-t border-b border-gray-100" style={{ height: '56px' }}>
                        <div className="relative w-full">
                            <Search className="absolute ml-3 top-1/2 transform -translate-y-1/2 w-4 text-gray-900 z-10" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="px-10 bg-[#F7F7F8] border-none focus:border-none focus:ring-0 rounded-xl"
                                style={{ height: '32px' }}
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-900 hover:text-gray-600 transition-colors cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto bg-white">
                    {filteredConversations.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
                            <h3 className="text-lg font-medium text-gray-700 mb-2">
                                {!!searchQuery && 'No conversations found'}
                            </h3>
                            <p className="text-center text-gray-500 mb-6 max-w-sm">
                                {!!searchQuery && 'Try adjusting your search to find what you\'re looking for.'}
                            </p>
                        </div>
                    ) : (
                        filteredConversations.map((conversation: any) => {
                            if (!conversation || !conversation.participants || !Array.isArray(conversation.participants)) return null
                            const otherUserId = conversation.participants.find((p: string) => p !== user?._id) || user?._id
                            const conversationKey = typeof conversation._id === 'object'
                                ? `${(conversation._id as any).sender}-${(conversation._id as any).receiver}`
                                : conversation._id
                            if (!otherUserId) return null
                            return (
                                <ConversationItem
                                    key={conversationKey}
                                    conversation={conversation}
                                    isSelected={selectedConversationUserId === otherUserId}
                                    onSelect={() => handleConversationSelect(otherUserId)}
                                    currentUserId={user?._id || ''}
                                />
                            )
                        }).filter(Boolean)
                    )}
                </div>
            </div>

            <div className="flex-1 flex flex-col bg-white h-full">
                <div className="bg-[#F7F7F8]">
                    <div className="flex items-center justify-between" style={{ height: '56px' }}>
                    </div>
                </div>
                {selectedConversationUserId ? (
                    <ConversationView
                        userId={selectedConversationUserId}
                        onBack={() => setSelectedConversationUserId(null)}
                    />
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
                        <div className="text-center max-w-md">
                            <h2 className="font-semibold text-black mb-2" style={{ fontSize: '16px' }}>Start a conversation</h2>
                            <p className="text-gray-600 mb-4 text-center" style={{ fontSize: '14px' }}>
                                Connect with artists you follow<br />or who follow you.
                            </p>
                            <Button
                                variant="accent"
                                onClick={() => setNewMessageModalOpen(true)}
                                className=" duration-200"
                                style={{ fontSize: '12px', width: '120px', height: '24px' }}
                            >
                                New Message
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}


