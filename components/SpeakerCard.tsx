'use client'

import Image from 'next/image'
import { Twitch, Twitter, Linkedin } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface SpeakerCardProps {
  name?: string
  role?: string
  highlight?: string
  imageSrc?: string
}

export default function SpeakerCard({
  name = 'Astra Vex',
  role = 'Pro FPS Analyst',
  highlight = 'World Finals MVP Panelist',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577351/site-images/team-people/12903244.jpg',
}: Partial<SpeakerCardProps>) {
  return (
    <Card className="overflow-hidden rounded-2xl border-white/10 bg-[#121025]/70 text-white">
      <Image src={imageSrc} alt={name} width={600} height={600} unoptimized className="h-56 w-full object-cover" />
      <div className="p-5">
        <p className="inline-flex rounded-full border border-[#FF6B6B]/40 bg-[#FF6B6B]/10 px-2.5 py-1 text-xs text-[#FFB3B3]">{highlight}</p>
        <h3 className="mt-3 text-xl font-bold">{name}</h3>
        <p className="text-sm text-white/70">{role}</p>
        <div className="mt-4 flex gap-3 text-white/70">
          <Twitter className="h-4 w-4" />
          <Twitch className="h-4 w-4" />
          <Linkedin className="h-4 w-4" />
        </div>
      </div>
    </Card>
  )
}
