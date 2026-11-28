'use client'

import { useEffect, useId, useRef, type MouseEvent } from 'react'
import { ArrowUpRight, GraduationCap, Trophy, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const registrationUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSdUBWGyq7NvOAaRZav8jp53mhcSkNeizOJxYoEtkCRJbuy_8w/viewform?usp=sharing&ouid=115886644858045959920'

type LsatPopupProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LsatPopup({ open, onOpenChange }: LsatPopupProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onOpenChange(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = document.querySelectorAll<HTMLElement>(
        '[data-lsat-dialog] a[href], [data-lsat-dialog] button:not([disabled])',
      )
      const first = focusableElements[0]
      const last = focusableElements[focusableElements.length - 1]

      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onOpenChange])

  function closeOnBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onOpenChange(false)
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-foreground/45 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onMouseDown={closeOnBackdrop}
    >
      <section
        data-lsat-dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-lg overflow-hidden rounded-t-3xl border border-primary/30 bg-background p-6 shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <div className="aura pointer-events-none absolute inset-0" aria-hidden="true" />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-border bg-background/80 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Close L-SAT 2027 promotion"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Trophy className="size-3.5" aria-hidden="true" />
            L-SAT 2027
          </span>
          <h2
            id={titleId}
            className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Lakshya Talent Search Exam
          </h2>
          <p className="mt-3 text-pretty font-semibold text-primary">
            Empowering dreams and building futures.
          </p>
          <p className="mt-3 flex items-start gap-2 text-pretty leading-relaxed text-muted-foreground">
            <GraduationCap className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            Open to students from 6th to 12th grade. Register for scholarships,
            exciting cash prizes, and awards.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Exams are held every Sunday in-person, with pen-and-paper sessions.
          </p>
          <Button
            render={
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
            size="lg"
            className="mt-6 w-full rounded-full glow"
          >
            Register for L-SAT 2027
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  )
}
