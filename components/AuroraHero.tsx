'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays, MapPin, Zap } from 'lucide-react'
import { AuroraBackground } from '@/components/ui/backgrounds/aurora-background'
import { TextGenerateEffect } from '@/components/ui/text/text-generate-effect'
import { Button } from '@/components/ui/button'

interface AuroraHeroProps {
  imageSrc?: string
}

export default function AuroraHero({
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577700/site-images/hero-backgrounds/13551578.jpg',
}: Partial<AuroraHeroProps>) {
  return (
    <section className="relative overflow-hidden">
      <AuroraBackground>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-24 md:grid-cols-2 md:px-6 md:py-28">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs text-white/90">
              <Zap className="h-3.5 w-3.5 text-[#FF6B6B]" />
              NexusGG Championship Weekend
            </div>
            <TextGenerateEffect
              words="Compete. Conquer. Claim the Nexus."
              className="text-4xl font-extrabold leading-tight text-white md:text-6xl"
            />
            <p className="mt-4 max-w-xl text-white/75">
              The ultimate esports tournament platform for top teams, massive prize pools, and nonstop action.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-white/90">
              <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1"><CalendarDays className="mr-1 inline h-3.5 w-3.5" />Aug 23–25, 2026</span>
              <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1"><MapPin className="mr-1 inline h-3.5 w-3.5" />Neo Arena, Los Angeles</span>
              <span className="rounded-full border border-[#FFD700]/40 bg-[#FFD700]/10 px-3 py-1 text-[#FFD700]">$500K Prize Pool</span>
            </div>
            <div className="mt-8 flex gap-3">
              <Button asChild className="rounded-xl bg-[#5B21B6] px-6 py-3 text-white hover:bg-[#6D28D9]">
                <Link href="#player-registration">Register Team</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-xl border-white/30 bg-white/5 text-white hover:bg-white/10">
                <Link href="#tickets">Get Tickets</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#5B21B6]/50 to-[#FF6B6B]/40 blur-2xl" />
            <Image
              src={imageSrc}
              alt="NexusGG Hero"
              width={1200}
              height={800}
              unoptimized
              className="relative rounded-3xl border border-white/15 object-cover"
            />
          </div>
        </div>
      </AuroraBackground>
    </section>
  )
}
