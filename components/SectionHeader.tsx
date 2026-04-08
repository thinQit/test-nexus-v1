"use client";

import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function SectionHeader({
  title = 'Section Title',
  subtitle = 'Section subtitle',
  ctaText = '',
  ctaHref = '#',
}: {
  title?: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
        <p className="mt-2 text-white/70">{subtitle}</p>
      </div>
      {ctaText ? (
        <Button asChild><Link href={ctaHref}>{ctaText}</Link></Button>
      ) : null}
    </div>
  )
}
