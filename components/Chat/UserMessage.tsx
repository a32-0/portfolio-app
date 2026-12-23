import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export default function UserMessage({ children }: Props) {
  return (
    <div className="bg-chat-accent max-w-75 self-end rounded-[20px] rounded-tr-none px-4 py-3 text-base leading-[1.35] font-medium text-white whitespace-pre-wrap">
      {children}
    </div>
  )
}
