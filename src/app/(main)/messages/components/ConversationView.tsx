'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { format, isThisWeek, isSameDay } from 'date-fns'

import useMessagesStore from '@/store/messages'
import useUserStore from '@/store/user'
import { Button } from '@/components/ui/button'
import Avatar from '@/components/Avatar'
import Link from 'next/link'
import { Route } from '@/utils/routes'
import MessageItem from './MessageItem'
import MessageInput from '@/components/MessageInput'
import { getMockUserById, getMockMessages } from '@/lib/mockData'

interface ConversationViewProps {
    userId: string
    onBack: () => void
}

interface DateHeaderProps {
    date: Date
}

function DateHeader({ date }: DateHeaderProps) {
    const formatDateHeader = (date: Date) => {
        if (isThisWeek(date, { weekStartsOn: 1 })) {
            return format(date, 'EEEE')
        } else {
            return format(date, 'EEEE, MMM d')
        }
    }

    return (
        <div className="flex justify-center my-4">
            <span className="text-gray-600 text-xs font-medium px-3 py-1">
                {formatDateHeader(date)}
            </span>
        </div>
    )
}



export default function ConversationView({ userId }: ConversationViewProps) {
    const [messageText, setMessageText] = useState('')
    const [isSending, setIsSending] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const messagesContainerRef = useRef<HTMLDivElement>(null)
    const [contextSenderRole, setContextSenderRole] = useState<string | null>(null)
    const [contextReceiverRole, setContextReceiverRole] = useState<string | null>(null)

    const user = useUserStore(state => state.user)
    const {
        markConversationAsRead,
        refreshConversations,
        refreshUnreadCount,
    } = useMessagesStore()

    // Use mock data instead of API calls - render directly, don't store to avoid loops
    const conversationData = userId ? getMockMessages(userId) : []
    const otherUserData = userId ? getMockUserById(userId) : null

    const mutateConversation = useCallback(() => {
        console.log('TODO: Refetch conversation - to be implemented by candidate')
    }, [])

    const mutateConversationRef = useRef(mutateConversation)
    mutateConversationRef.current = mutateConversation

    useEffect(() => {
        if (userId && typeof window !== 'undefined') {
            try {
                const storedSenderRole = sessionStorage.getItem(`messages.senderRole.${userId}`)
                const storedReceiverRole = sessionStorage.getItem(`messages.receiverRole.${userId}`)

                setContextSenderRole(storedSenderRole)
                setContextReceiverRole(storedReceiverRole || null)
            } catch (e) {
                console.error('Error getting sender and receiver roles:', e)
                setContextReceiverRole(null)
            }
        }
    }, [userId])

    useEffect(() => {
        // Mark as read once when conversation loads
        if (userId && user?._id) {
            console.log('TODO: Mark conversation as read - to be implemented by candidate')
            markConversationAsRead(userId)
            refreshConversations()
            refreshUnreadCount()
        }
    }, [userId, user?._id, markConversationAsRead, refreshConversations, refreshUnreadCount])

    const getOtherUserDisplayInfo = () => {
        if (!otherUserData) return {
            name: '',
            profilePicture: undefined,
            hasMultipleRoles: false,
            djName: null,
            producerName: null,
            showSeparateLinks: false
        }

        const isSelfConversation = otherUserData._id === user?._id

        if (isSelfConversation) {
            const profilePicture = otherUserData.profilePicture
            return {
                name: "My messages",
                profilePicture,
                hasMultipleRoles: false,
                djName: null,
                producerName: null,
                showSeparateLinks: false
            }
        }

        // Simplified for candidate test - no role system
        return {
            name: otherUserData.name,
            profilePicture: otherUserData.profilePicture,
            hasMultipleRoles: false,
            djName: otherUserData.name,
            producerName: otherUserData.name,
            showSeparateLinks: false
        }
    }

    const otherUserDisplayInfo = getOtherUserDisplayInfo()

    // Render directly from conversationData instead of storing it
    const messagesForView = conversationData

    useEffect(() => {
        // Scroll only the messages container, not the entire page
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
        }
    }, [messagesForView])

    // Parent controls selectedConversationUserId; avoid updating it here to prevent update loops

    const stableRefreshConversations = useCallback(() => {
        if (mutateConversationRef.current) {
            mutateConversationRef.current()
        }
    }, [])

    const handleSendMessage = async () => {
        if (!messageText.trim() || isSending) return

        setIsSending(true)
        try {
            // TODO: Candidate will implement message sending API call
            console.log('TODO: Send message - to be implemented by candidate', {
                receiverId: userId,
                text: messageText.trim(),
            })

            setMessageText('')
            refreshConversations()
            stableRefreshConversations()
            mutateConversation()
        } catch (error) {
            console.error('Error sending message:', error)
        } finally {
            setIsSending(false)
        }
    }


    return (
        <div className="flex flex-col h-screen min-h-0">
            {/* Header */}
            <div className="flex items-center gap-2 py-2 border-b border-t border-gray-100  bg-white px-2" style={{ height: '56px' }}>
                <Avatar
                    src={otherUserDisplayInfo?.profilePicture || undefined}
                    entityId={userId}
                    width={36}
                    height={36}
                    className="rounded-full"
                />

                <div className="flex-1">
                    {otherUserDisplayInfo?.showSeparateLinks ? (
                        <div className="flex items-center gap-1">
                            <Link
                                href={`${Route.PROFILE}/${otherUserData?._id}`}
                                className="font-bold text-gray-900 text-[16px] hover:underline cursor-pointer"
                                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                                onClick={(e) => {

                                    if (otherUserData?._id && typeof window !== 'undefined') {
                                        try {
                                            localStorage.setItem(`profile.viewingRole.${otherUserData._id}`, 'dj')
                                        } catch (error) {
                                            console.warn('Could not save viewing role to localStorage', error)
                                        }
                                    }
                                }}
                            >
                                {otherUserDisplayInfo.djName}
                            </Link>
                            <span className="font-bold text-gray-900 text-[16px]"> / </span>
                            <Link
                                href={`${Route.PROFILE}/${otherUserData?._id}`}
                                className="font-bold text-gray-900 text-[16px] hover:underline cursor-pointer"
                                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                                onClick={(e) => {
                                    if (otherUserData?._id && typeof window !== 'undefined') {
                                        try {
                                            localStorage.setItem(`profile.viewingRole.${otherUserData._id}`, 'producer')
                                        } catch (error) {
                                            console.warn('Could not save viewing role to localStorage', error)
                                        }
                                    }
                                }}
                            >
                                {otherUserDisplayInfo.producerName}
                            </Link>
                        </div>
                    ) : (
                        otherUserData?._id === user?._id ? (
                            // For self-conversations, just show text without link
                            <span className="font-bold text-gray-900 text-[16px]">
                                {otherUserDisplayInfo?.name || ''}
                            </span>
                        ) : (
                            <Link
                                href={`${Route.PROFILE}/${otherUserData?._id}`}
                                className="font-bold text-gray-900 text-[16px] hover:underline cursor-pointer"
                                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                                onClick={(e) => {
                                    const roleToSet = contextReceiverRole
                                    if (otherUserData?._id && roleToSet && typeof window !== 'undefined') {
                                        try {
                                            localStorage.setItem(`profile.viewingRole.${otherUserData._id}`, roleToSet)
                                        } catch (error) {
                                            console.warn('Could not save viewing role to localStorage', error)
                                        }
                                    }
                                }}
                            >
                                {otherUserDisplayInfo?.name || ''}
                            </Link>
                        )
                    )}
                </div>
            </div>

            {/* Messages */}
            <div
                ref={messagesContainerRef}
                className="flex-1 overflow-y-auto p-6 space-y-4 bg-white"
                style={{ maxHeight: 'calc(100vh - 250px)' }}
            >
                {messagesForView.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-500">
                    </div>
                ) : (
                    messagesForView.map((message: any, index: number) => {
                        const allConversationTracks = messagesForView
                            .flatMap((msg: any) => (msg.trackRequests || []) as any[])
                            .map((tr: any) => tr?.track)
                            .filter(Boolean)

                        const currentMessageDate = new Date((message as any).createdAt)
                        const previousMessage = index > 0 ? messagesForView[index - 1] : null
                        const previousMessageDate = previousMessage ? new Date((previousMessage as any).createdAt) : null

                        const showDateHeader = !previousMessageDate || !isSameDay(currentMessageDate, previousMessageDate)

                        return (
                            <div key={String(message._id) || `message-${index}`}>
                                {showDateHeader && <DateHeader date={currentMessageDate} />}
                                <MessageItem
                                    message={message}
                                    isOwn={
                                        typeof message.sender === 'string'
                                            ? message.sender === user?._id
                                            : message.sender?._id === user?._id
                                    }
                                    otherUser={otherUserData}
                                    currentUserId={user?._id || ''}
                                    currentUser={user}
                                    allConversationTracks={allConversationTracks}
                                    showTrackRequest={true}
                                />
                            </div>
                        )
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="px-6 border-t border-gray-200 bg-white"
                style={{ height: '90px', boxSizing: 'border-box' }}>
                <div className="flex gap-3 items-center h-full">
                    <MessageInput
                        messageText={messageText}
                        setMessageText={setMessageText}
                        onSend={handleSendMessage}
                        placeholder="Type a message..."
                        disabled={isSending}
                    />
                    <Button
                        variant="accent"
                        onClick={handleSendMessage}
                        disabled={!messageText.trim() || isSending}
                        className="px-4 py-2 text-[12px] font-weight-semibold my-auto"
                        style={{ width: '100px', height: '24px' }}
                    >
                        {isSending ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <span>Send</span>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    )
} 