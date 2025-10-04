import { KeyboardEvent, forwardRef, useEffect, useRef } from 'react'

import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface MessageInputProps {
	messageText: string
	setMessageText: (text: string) => void
	onSend: () => void
	placeholder?: string
	disabled?: boolean
}

const MessageInput = forwardRef<HTMLTextAreaElement, MessageInputProps>(
	(
		{ messageText, setMessageText, onSend, placeholder = 'Type a message...', disabled = false },
		ref
	) => {
		const internalTextareaRef = useRef<HTMLTextAreaElement>(null)
		const textareaRef = ref || internalTextareaRef
		const INITIAL_HEIGHT = 33.5
		const MAX_HEIGHT = 64

		const adjustTextareaHeight = () => {
			const ta = (textareaRef as React.RefObject<HTMLTextAreaElement>).current
			if (!ta) return

			ta.style.height = 'auto'
			const scrollHeight = ta.scrollHeight
			const newHeight = Math.min(Math.max(scrollHeight, INITIAL_HEIGHT), MAX_HEIGHT)
			ta.style.height = `${newHeight}px`
			ta.style.overflowY = scrollHeight > MAX_HEIGHT ? 'auto' : 'hidden'
		}

		useEffect(() => {
			adjustTextareaHeight()
		}, [messageText])

		const handleKeyPress = (e: KeyboardEvent) => {
			if (e.key === 'Enter' && !e.shiftKey) {
				e.preventDefault()
				onSend()
			}
		}

		return (
			<Textarea
				ref={textareaRef}
				placeholder={placeholder}
				value={messageText}
				onChange={e => setMessageText(e.target.value)}
				onKeyDown={handleKeyPress}
				disabled={disabled}
				rows={1}
				className={cn(
					'box-border file:text-foreground placeholder:text-muted-foreground dark:bg-input/30 border-input flex w-full min-w-0 rounded-sm bg-[#F7F7F8] px-3 py-2 text-base leading-[18px] shadow-xs transition-[color,box-shadow] outline-none md:text-sm border-none',
					'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[1px]',
					'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive'
				)}
				style={{
					height: `${INITIAL_HEIGHT}px`,
					minHeight: `${INITIAL_HEIGHT}px`,
					overflowY: 'hidden',
				}}
			/>
		)
	}
)

MessageInput.displayName = 'MessageTextarea'

export default MessageInput
