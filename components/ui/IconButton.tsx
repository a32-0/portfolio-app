import type { MouseEventHandler, ReactNode } from 'react'

type Props = {
  children: ReactNode
  label: string
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  size?: 'md' | 'sm'
  variant?: 'solid' | 'plain'
  'aria-expanded'?: boolean
}

const BASE_CLASSES =
  'flex shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-80 disabled:pointer-events-none disabled:opacity-40'

const VARIANT_CLASSES = {
  solid: 'bg-primary text-white',
  plain: 'bg-transparent text-current',
}

const SIZE_CLASSES = {
  md: 'h-12 w-12',
  sm: 'h-8 w-8',
}

export default function IconButton({
  children,
  label,
  onClick,
  type = 'button',
  disabled,
  className,
  size = 'md',
  variant = 'solid',
  ...aria
}: Props) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]}${className ? ` ${className}` : ''}`
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={classes}
      {...aria}
    >
      {children}
    </button>
  )
}
