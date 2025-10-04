'use client'

import React from 'react'
import { format } from 'date-fns'

import { cn } from '@/lib/utils'
import { formatText } from '@/lib/utils/textFormatter'
import { Check, CheckCheck } from 'lucide-react'
import ConversationTrackItem from './ConversationTrackItem'
import Link from 'next/link'

interface MessageItemProps {
    message: any
    isOwn: boolean
    otherUser: any
    currentUserId: string
    currentUser: any
    allConversationTracks?: any[]
    showTrackRequest?: boolean
}


function MessageItem({ message, isOwn, allConversationTracks = [], showTrackRequest = true }: MessageItemProps) {
    const formatTime = (timestamp: string) => {
        return format(new Date(timestamp), 'HH:mm')
    }

    const hasTrackSubmission = message.trackRequests?.length > 0
    const hasSingleTrack = message.singleTrack && !hasTrackSubmission
    const submissionTitle = message.trackRequests?.[0]?.submission?.title || 'Track Submission'
    const submissionId = message.trackRequests?.[0]?.submission?._id

    return (
        <div className={cn('flex gap-3 mb-4', isOwn && 'flex-row-reverse')}>
            <div className={cn('max-w-xs lg:max-w-md bg-[#F7F7F8] rounded-lg px-4 py-2 shadow-s', isOwn && 'bg-[#E9EBFE] items-end')}>
                {hasTrackSubmission ? (
                    <div className="bg-gray-10 rounded-lg overflow-hidden w-[400px] py-0 ">
                        <div className={cn("px-0 pb-2 border-b border-gray-100 bg-[#F7F7F8]", isOwn && 'bg-[#E9EBFE] ')}>
                            {showTrackRequest && (
                                <p className="text-[12px] font-medium text-black ">
                                    In <Link href={`/submission/${submissionId}`} className="font-semibold text-[12px] underline text-black">{submissionTitle}</Link>
                                </p>
                            )}
                        </div>


                        <div className="p-0 space-y-0 bg-white">
                            {message.trackRequests.map((trackRequest: any, index: number) => (
                                <ConversationTrackItem
                                    key={trackRequest._id || index}
                                    track={trackRequest.track}
                                    submissionId={submissionId}
                                    allConversationTracks={allConversationTracks}
                                    trackRequestId={trackRequest._id}
                                    status={trackRequest.status}
                                    submission={trackRequest.submission}
                                />
                            ))}
                        </div>

                        {/* Message Text Below Tracks */}
                        {message.text ? (
                            <div className={cn("px-0 pb-0 pt-2 bg-[#F7F7F8]", isOwn && 'bg-[#E9EBFE]')}>
                                <p className="text-sm text-black leading-relaxed">
                                    {formatText(message.text)}
                                </p>
                            </div>
                        ) : (
                            <div className={cn("px-0 pb-0 pt-2 bg-[#F7F7F8]", isOwn && 'bg-[#E9EBFE]')}>
                            </div>
                        )}
                    </div>
                ) : hasSingleTrack ? (
                    <div className="bg-gray-10 rounded-lg overflow-hidden w-[400px] pt-2 ">
                        <div className="p-0 space-y-0 bg-white">
                            <ConversationTrackItem
                                track={message.singleTrack}
                                allConversationTracks={allConversationTracks}
                            />
                        </div>
                        {message.text ? (
                            <div className={cn("px-0 pb-0 pt-2 bg-[#F7F7F8]", isOwn && 'bg-[#E9EBFE]')}>
                                <p className="text-sm text-black leading-relaxed">
                                    {formatText(message.text)}
                                </p>
                            </div>
                        ) : (
                            <div className={cn("px-0 pb-0 pt-2 bg-[#F7F7F8]", isOwn && 'bg-[#E9EBFE]')}>
                            </div>
                        )}
                    </div>
                ) : (
                    <div
                        className={cn('rounded-lg', isOwn && 'bg-[#E9EBFE] text-black ml-auto', !isOwn && 'bg-[#F7F7F8] text-black')}
                    >
                        {message.text && (
                            <p className="text-sm">{formatText(message.text)}</p>
                        )}
                    </div>
                )}

                {/* Timestamp */}
                <div className="flex items-center justify-end gap-1">
                    <div className={cn('text-xs text-gray-500', isOwn && 'text-right')}>
                        {formatTime(message.createdAt)}
                    </div>

                    {isOwn && (
                        <div className="flex items-center ml-1">
                            {message.isRead ? (
                                <CheckCheck className="w-3 h-3 text-blue-500" />
                            ) : (
                                <Check className="w-3 h-3 text-gray-400" />
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MessageItem