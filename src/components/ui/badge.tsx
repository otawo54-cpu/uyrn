import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-navy-50 text-navy-700',
        outline: 'border border-line bg-white text-navy-600',
        pending: 'bg-pending-bg text-pending-fg',
        approved: 'bg-approved-bg text-approved-fg',
        rejected: 'bg-rejected-bg text-rejected-fg',
        gold: 'bg-gold-100 text-gold-700',
        navy: 'bg-navy-800 text-white',
        soft: 'bg-gold-50 text-gold-600',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
