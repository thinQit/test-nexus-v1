'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function GlowButton({
  text = 'Join the Battle',
  className = '',
}: {
  text?: string
  className?: string
}) {
  return (
    <Button
      className={cn(
        'rounded-xl bg-[#5B21B6] px-6 py-3 text-white shadow-[0_0_35px_rgba(91,33,182,0.55)] hover:bg-[#6D28D9]',
        className
      )}
    >
      {text}
    </Button>
  )
}
