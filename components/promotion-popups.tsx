'use client'

import { useEffect, useState } from 'react'
import { LsatPopup } from '@/components/lsat-popup'
import { TopIqReadyPopup } from '@/components/topiqready-popup'

export function PromotionPopups() {
  const [topIqReadyOpen, setTopIqReadyOpen] = useState(true)
  const [lsatOpen, setLsatOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTopIqReadyOpen(false)
      setLsatOpen(true)
    }, 15_000)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <TopIqReadyPopup
        open={topIqReadyOpen}
        onOpenChange={setTopIqReadyOpen}
      />
      <LsatPopup open={lsatOpen} onOpenChange={setLsatOpen} />
    </>
  )
}
