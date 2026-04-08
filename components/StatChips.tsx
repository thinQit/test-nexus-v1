"use client";

import { Trophy, Users, Timer } from 'lucide-react'

export default function StatChips() {
  return (
    <div className="flex flex-wrap gap-2">
      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white"><Trophy className="mr-1 inline h-3.5 w-3.5 text-[#FFD700]" />$500K Pool</span>
      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white"><Users className="mr-1 inline h-3.5 w-3.5 text-[#FF6B6B]" />64 Teams</span>
      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white"><Timer className="mr-1 inline h-3.5 w-3.5 text-[#5B21B6]" />3 Days</span>
    </div>
  )
}
