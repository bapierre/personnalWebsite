'use client'

import { useState } from 'react'

export type HoverTarget = 'curify' | 'refinedware' | 'nomadmaxing' | 'marketistats' | 'contextboard' | 'travelmaxing' | 'vanpeltventures' | 'social' | 'mrr' | 'travel' | 'mail' | 'x' | 'instagram' | 'youtube' | 'linkedin' | 'github' | null

export function useHoverState() {
  const [currentHover, setCurrentHover] = useState<HoverTarget>(null)
  const [lockedHover, setLockedHover] = useState<HoverTarget>(null)

  const handleMouseEnter = (target: HoverTarget) => {
    setCurrentHover(target)
    setLockedHover(target)
  }

  const handleMouseLeave = () => {
    setCurrentHover(null)
  }

  const dismissLocked = () => {
    setLockedHover(null)
  }

  // The active hover takes priority, otherwise fall back to the locked/cached value
  const activeHover = currentHover ?? lockedHover

  return {
    currentHover: activeHover,
    lockedHover,
    handleMouseEnter,
    handleMouseLeave,
    dismissLocked
  }
}
