import Logo from '@/components/ui/Logo'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  isThinking?: boolean
}

export default function BotMessage({ children, className = '', isThinking = false }: Props) {
  return (
    <div className="flex items-start gap-3">
      <div className="shrink-0">
        <Logo size={24} animation={isThinking ? 'thinking' : 'rest'} />
      </div>
      <div className={`min-w-0 flex-1 text-base leading-[1.45] ${className}`}>{children}</div>
    </div>
  )
}
