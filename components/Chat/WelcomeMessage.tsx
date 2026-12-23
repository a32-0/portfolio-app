import Logo from '@/components/ui/Logo'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  isLive?: boolean
}

export default function WelcomeMessage({ children, isLive = false }: Props) {
  return (
    <div className="flex flex-col items-start gap-6">
      <Logo size={48} animation={isLive ? 'staring' : 'rest'} />
      <p className="text-chat-text text-2xl leading-[1.15] font-bold tracking-[-0.02em] sm:text-[1.75rem]">
        {children}
      </p>
    </div>
  )
}
