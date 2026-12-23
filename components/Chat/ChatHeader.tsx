import type { MouseEventHandler } from 'react'
import { CHAT_NAME } from '@/data/chatbot/ui'
import IconButton from '@/components/ui/IconButton'
import { CloseIcon } from '@/components/ui/icons'

type Props = {
  onClose: MouseEventHandler<HTMLButtonElement>
}

export default function ChatHeader({ onClose }: Props) {
  return (
    <div className="border-chat-divider text-chat-text -mx-4 box-content flex h-18 shrink-0 items-center justify-between border-b px-4 sm:-mx-6 sm:px-6 lg:h-20">
      <span className="text-xl font-bold">{CHAT_NAME}</span>
      <IconButton onClick={onClose} label="Close chat">
        <CloseIcon />
      </IconButton>
    </div>
  )
}
