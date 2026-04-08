"use client";

import Link from 'next/link'
import { Twitch, Youtube, Twitter, Instagram } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SiteFooterProps {
  className?: string
}

export default function SiteFooter({ className = '' }: Partial<SiteFooterProps>) {
  return (
    <footer className={cn('border-t border-white/10 bg-[#07060F] text-white', className)}>
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <h3 className="text-xl font-extrabold text-white">NexusGG</h3>
            <p className="mt-3 text-sm text-white/70">
              Competitive esports tournaments, elite talent, and high-energy live experiences.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li><Link href="#tournaments">Upcoming Tournaments</Link></li>
              <li><Link href="#leaderboard">Leaderboard</Link></li>
              <li><Link href="#teams">Teams</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Event</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li><Link href="#schedule">Schedule</Link></li>
              <li><Link href="#tickets">Tickets</Link></li>
              <li><Link href="#venue">Venue</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Follow</h4>
            <div className="mt-3 flex gap-3 text-white/80">
              <Twitch className="h-5 w-5" />
              <Youtube className="h-5 w-5" />
              <Twitter className="h-5 w-5" />
              <Instagram className="h-5 w-5" />
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-5 text-xs text-white/50">
          © 2026 NexusGG. All rights reserved. Terms · Privacy · Code of Conduct.
        </div>
      </div>
    </footer>
  )
}
