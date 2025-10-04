'use client'

import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import Avatar from '@/components/Avatar'
import { formatText } from '@/lib/utils/textFormatter'

interface ConversationItemProps {
    conversation: any
    isSelected: boolean
    onSelect: () => void
    currentUserId: string
}

function ConversationItem({ conversation, isSelected, onSelect, currentUserId }: ConversationItemProps) {
    if (!conversation?.lastMessage?.sender || !conversation?.lastMessage?.receiver) {
        console.warn('Invalid conversation data:', conversation)
        return null
    }

    const otherUser = conversation.lastMessage.sender._id === currentUserId
        ? conversation.lastMessage.receiver
        : conversation.lastMessage.sender

    if (!otherUser || !otherUser._id) {
        console.warn('Invalid otherUser data:', otherUser)
        return null
    }

    const displayInfo = {
        name: otherUser?.name || 'Unknown User',
        profilePicture: otherUser?.profilePicture
    }

    const formatMessageTime = (timestamp: string) => {
        const date = new Date(timestamp)
        const now = new Date()
        const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

        if (diffInHours < 24) {
            return format(date, 'HH:mm')
        } else if (diffInHours < 24 * 7) {
            return format(date, 'EEE')
        } else {
            return format(date, 'dd/MM')
        }
    }

    const getMessagePreview = () => {
        if (conversation.lastMessage.trackRequests?.length > 0) {
            return `📎 ${conversation.lastMessage.trackRequests.length} track${conversation.lastMessage.trackRequests.length > 1 ? 's' : ''}`
        }
        if (conversation.lastMessage.text) {
            return formatText(conversation.lastMessage.text)
        }
        return 'New message'
    }

    return (
        <div
            className={cn(
                'flex items-center gap-4 cursor-pointer hover:bg-gray-50 transition-all duration-200 border-b border-gray-100 relative pl-4 pr-2',
                isSelected && 'bg-[#E9EBFE] '
            )}
            style={{ height: '56px' }}
            onClick={onSelect}
        >
            <div className="relative flex-shrink-0">
                <Avatar
                    src={displayInfo.profilePicture}
                    entityId={otherUser?._id}
                    width={36}
                    height={36}
                    className="rounded-full"
                />
                {/* {conversation.hasNewMessages && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                )} */}
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                    <h3 className={cn(
                        'text-[16px] text-gray-900 truncate text-base font-bold',
                        conversation.hasNewMessages && 'font-semibold text-gray-800'
                    )}>
                        {displayInfo.name}
                    </h3>
                    <span className="text-xs text-gray-500 ml-2 flex-shrink-0 font-medium mr-2">
                        {formatMessageTime(conversation.lastMessage.createdAt)}
                    </span>
                </div>

                <div className="flex items-center justify-between">
                    <p className={cn(
                        'text-sm text-gray-600 truncate leading-relaxed',
                        conversation.hasNewMessages && 'text-gray-700 font-medium'
                    )}
                        style={{ width: '91%' }}
                    >
                        {getMessagePreview()}
                    </p>
                    {conversation.unreadCount > 0 && (
                        <span className="bg-[#273AF4] text-white rounded-full mr-4 mb-2 flex-shrink-0 font-medium shadow-sm" style={{ width: '8px', height: '8px' }} />
                    )}
                </div>
            </div>
        </div>
    )
}


export default ConversationItem
