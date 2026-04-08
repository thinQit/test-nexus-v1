'use client'

import { useEffect, useState } from 'react'
import { Clock3, AlertTriangle } from 'lucide-react'

export default function CountdownTimer() {
  const target = new Date('2026-08-23T09:00:00-07:00').getTime()
  const [timeLeft, setTimeLeft] = useState(target - Date.now())

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(target - Date.now()), 1000)
    return () => clearInterval(id)
  }, [target])

  const total = Math.max(timeLeft, 0)
  const days = Math.floor(total / (1000 * 60 * 60 * 24))
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((total / (1000 * 60)) % 60)
  const seconds = Math.floor((total / 1000) % 60)

  return <section />
}
