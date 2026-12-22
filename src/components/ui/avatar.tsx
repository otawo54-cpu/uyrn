import { cn } from '@/lib/utils'

interface AvatarProps {
  initials: string
  className?: string
  tone?: 'navy' | 'gold' | 'light'
}

export function Avatar({ initials, className, tone = 'navy' }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full text-xs font-bold uppercase',
        tone === 'navy' && 'bg-navy-100 text-navy-700',
        tone === 'gold' && 'bg-gold-100 text-gold-700',
        tone === 'light' && 'bg-white/10 text-white',
        className,
      )}
    >
      {initials}
    </span>
  )
}
