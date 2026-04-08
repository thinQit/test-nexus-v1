'use client'

import Link from 'next/link'
import { Menu, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavLink {
  label: string
  href: string
}

interface SiteNavbarProps {
  logoText?: string
  links?: NavLink[]
  ctaText?: string
  ctaHref?: string
  transparentOnHero?: boolean
  className?: string
}

export default function SiteNavbar({
  logoText = 'NexusGG',
  links = [
    { label: 'Tournaments', href: '#tournaments' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Tickets', href: '#tickets' },
    { label: 'Leaderboard', href: '#leaderboard' },
  ],
  ctaText = 'Register Now',
  ctaHref = '#player-registration',
  transparentOnHero = true,
  className = '',
}: Partial<SiteNavbarProps>) {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-white/10 backdrop-blur-xl',
        transparentOnHero ? 'bg-black/30' : 'bg-[#0B0A14]/95',
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-white">
          <Trophy className="h-5 w-5 text-[#FFD700]" />
          <span className="text-lg font-extrabold tracking-wide">{logoText}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className="text-sm font-medium text-white/80 transition hover:text-[#FF6B6B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden rounded-xl bg-[#5B21B6] px-5 py-2 text-white shadow-[0_0_30px_rgba(91,33,182,0.45)] hover:bg-[#6D28D9] md:inline-flex"
          >
            <Link href={ctaHref}>{ctaText}</Link>
          </Button>
          <button
            type="button"
            className="inline-flex rounded-lg border border-white/15 p-2 text-white md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
