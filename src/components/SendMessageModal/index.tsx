'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog'
import { X } from 'lucide-react'
import Link from 'next/link'
import { format, isThisWeek, isSameDay } from 'date-fns'
import Avatar from '@/components/Avatar'
import useSWR from 'swr'
import useUserStore from '@/store/user'
import useMessagesStore from '@/store/messages'
import { Route } from '@/utils/routes'
import { usePathname } from 'next/navigation'
import MessageItem from '@/app/(main)/messages/components/MessageItem'
import MessageInput from '../MessageInput'

interface SendMessageModalProps {
    isOpen: boolean
    onClose: () => void
    recipient: {
        _id: string
        name: string
        profilePicture?: string
        roles?: string[]
        role?: string
        activeRole?: string
        djProfile?: {
            name?: string
            profilePicture?: string
        }
        producerProfile?: {
            name?: string
            profilePicture?: string
        }
    }
    onMessageSent?: () => void
    title?: string
    receiverRole?: string
    trackRequestId?: string
    singleTrack?: string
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

export default function SendMessageModal({
    isOpen,
    onClose,
    recipient,
    onMessageSent,
    title = "Send message",
    receiverRole,
    trackRequestId,
    singleTrack
}: SendMessageModalProps) {
    const [messageText, setMessageText] = useState('')
    const [isSending, setIsSending] = useState(false)
    const messagesContainerRef = useRef<HTMLDivElement>(null)

    const user = useUserStore(state => state.user)
    const {
        refreshConversations: stableRefreshConversations,
        markConversationAsRead,
        refreshUnreadCount
    } = useMessagesStore()

    const [contextReceiverRole, setContextReceiverRole] = useState<string | null>(receiverRole || null)
    const [contextSenderRole, setContextSenderRole] = useState<string | null>(null)

    useEffect(() => {
        if (isOpen && typeof window !== 'undefined') {
            try {
                const storedSenderRole = sessionStorage.getItem(`messages.senderRole.${recipient._id}`)
                const storedReceiverRole = sessionStorage.getItem(`messages.receiverRole.${recipient._id}`)

                setContextSenderRole(storedSenderRole)
                setContextReceiverRole(storedReceiverRole || receiverRole || null)
            } catch (e) {
                console.error('Error getting sender and receiver roles:', e)
                setContextReceiverRole(receiverRole || null)
            }
        }
    }, [isOpen, recipient._id, receiverRole])

    const getRecipientDisplayInfo = () => {
        const recipientRoles = recipient.roles?.length ? recipient.roles : (recipient.role ? [recipient.role] : [])

        if (contextReceiverRole && recipientRoles.includes(contextReceiverRole as any)) {
            if (contextReceiverRole === 'dj' && recipient.djProfile) {
                return {
                    name: recipient.djProfile.name || recipient.name,
                    profilePicture: recipient.djProfile.profilePicture || recipient.profilePicture
                }
            } else if (contextReceiverRole === 'producer' && recipient.producerProfile) {
                return {
                    name: recipient.producerProfile.name || recipient.name,
                    profilePicture: recipient.producerProfile.profilePicture || recipient.profilePicture
                }
            }
        }

        if (recipient.name !== (recipient.djProfile?.name || recipient.producerProfile?.name)) {
            return {
                name: recipient.name,
                profilePicture: recipient.profilePicture
            }
        }

        return {
            name: recipient.name,
            profilePicture: recipient.profilePicture
        }
    }

    const recipientDisplayInfo = getRecipientDisplayInfo()

    // Use mock conversation data (no API calls)
    const conversationData: any[] = []
    const mutate = () => {
        console.log('TODO: Mutate conversation - to be implemented by candidate')
    }

    useEffect(() => {
        if (isOpen && recipient?._id && user?._id) {
            // TODO: Candidate will implement marking conversation as read
            markConversationAsRead(recipient._id)
            stableRefreshConversations()
            refreshUnreadCount()
        }
    }, [isOpen, conversationData, recipient?._id, user?._id, markConversationAsRead, stableRefreshConversations, refreshUnreadCount])

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
        }
    }

    useEffect(() => {
        if (conversationData && conversationData.length > 0) {
            scrollToBottom()
        }
    }, [conversationData])

    useEffect(() => {
        if (isOpen) {
            setTimeout(scrollToBottom, 100)
        }
    }, [isOpen])


    const handleClose = () => {
        onClose()
        setMessageText('')
    }

    const handleSend = async () => {
        if (!messageText.trim() || isSending) return

        setIsSending(true)
        try {
            // TODO: Candidate will implement send message API
            console.log('TODO: Send message - to be implemented by candidate', {
                receiverId: recipient._id,
                text: messageText.trim(),
                trackRequestId,
                singleTrack,
            })

            setMessageText('')

            stableRefreshConversations()
            mutate()
            onMessageSent?.()
            setTimeout(scrollToBottom, 100)
        } catch (error) {
            console.error('Error sending message:', error)
        } finally {
            setIsSending(false)
        }
    }

    const currentPath = usePathname()
    const isProfilePage = currentPath.includes(Route.PROFILE)

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="w-[600px] h-[600px] p-0 overflow-hidden flex flex-col" hasCancelAction={false}>
                {/* Custom close button - top right, vertically centered */}


                {/* Header */}
                <div className="flex flex-col items-center flex-shrink-0 relative">
                    <DialogClose
                        aria-label="Close"
                        className="absolute top-4 right-4 hover:text-gray-600 mt-2"
                    >
                        <X className="h-4 w-4 cursor-pointer" />
                    </DialogClose>
                    <div className="font-semibold text-gray-900 py-4" style={{ fontSize: '24px' }}>
                        {title.toUpperCase()}
                    </div>
                    <div className="w-full px-5 relative" style={{ height: '56px' }}>
                        <div className="border-t border-gray-200 mb-2"></div>
                        <div className="flex gap-2 justify-start py-1 px-2">
                            <Avatar
                                src={recipientDisplayInfo.profilePicture}
                                entityId={recipient._id}
                                width={36}
                                height={36}
                                className="rounded-full"
                            />
                            <div className="flex">
                                <Link href={`${Route.PROFILE}/${recipient?._id}`} passHref className="font-bold text-gray-900 text-[16px] hover:underline cursor-pointer my-auto"
                                    onClick={() => {
                                        if (isProfilePage) {
                                            onClose()
                                        }
                                    }}
                                >
                                    {recipientDisplayInfo?.name || ''}
                                </Link>
                            </div>
                        </div>
                        <div className="border-b border-gray-200 mt-2"></div>
                    </div>
                </div>

                {/* Conversation History */}
                <div
                    ref={messagesContainerRef}
                    className="flex-1 overflow-y-auto px-6 py-0"
                >
                    {conversationData && conversationData.length > 0 ? (
                        conversationData.map((message: any, index: number) => {
                            const isOwn = message.sender._id === user?._id
                            const allConversationTracks = conversationData
                                .flatMap((msg: any) => (msg.trackRequests || []) as any[])
                                .map((tr: any) => tr?.track)
                                .filter(Boolean)

                            const currentMessageDate = new Date(message.createdAt)
                            const previousMessage = index > 0 ? conversationData[index - 1] : null
                            const previousMessageDate = previousMessage ? new Date(previousMessage.createdAt) : null

                            const showDateHeader = !previousMessageDate || !isSameDay(currentMessageDate, previousMessageDate)

                            return (
                                <div key={String(message._id) || `message-${index}`}>
                                    {showDateHeader && <DateHeader date={currentMessageDate} />}
                                    <MessageItem
                                        key={message._id}
                                        message={message}
                                        isOwn={isOwn}
                                        allConversationTracks={allConversationTracks}
                                        otherUser={recipientDisplayInfo}
                                        currentUserId={user?._id || ''}
                                        currentUser={user}
                                        showTrackRequest={true}
                                    />
                                </div>
                            )
                        })
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            <div className="text-center">
                                <p className="text-lg font-bold mb-2 text-gray-900 ">Start the conversation</p>
                                <p className="text-sm text-gray-500">Send your first message to {recipientDisplayInfo.name}</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Message Input */}
                <div className="bg-white flex-shrink-0" style={{ height: '80px', boxSizing: 'border-box' }}>
                    <div className="border-t border-gray-200 mx-6 px-1 h-[16px]" />

                    <div className="px-6 pb-4" style={{ height: '64px', boxSizing: 'border-box' }}>
                        <div className="flex gap-3 items-center h-full">
                            <MessageInput
                                messageText={messageText}
                                setMessageText={setMessageText}
                                onSend={handleSend}
                                placeholder={`Message ${recipientDisplayInfo.name}...`}
                                disabled={isSending}
                            />
                            <Button
                                variant="accent"
                                onClick={handleSend}
                                disabled={!messageText.trim() || isSending}
                                className="px-4 py-2 text-[12px] font-semibold my-auto"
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
            </DialogContent>
        </Dialog>
    )
} 