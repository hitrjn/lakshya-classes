import type { Metadata } from 'next'
import { ArrowRight, BookOpenCheck, FileText, GraduationCap } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { TopIqReadyPromo } from '@/components/topiqready-promo'

export const metadata: Metadata = {
  title: 'Class Notes | Lakshya Classes',
  description:
    'Browse class-wise study notes for Classes 6 to 12 from Lakshya Classes.',
  alternates: {
    canonical: '/notes',
  },
}

const classNineNotes = [
  {
    subject: 'Biology',
    url: 'https://drive.google.com/file/d/12wzvESqlZzc6cTna1R0JEfrTSS4F9vQB/view?usp=drivesdk',
    icon: BookOpenCheck,
  },
  {
    subject: 'Chemistry',
    url: 'https://drive.google.com/file/d/1DQJUmA7uSt99IIIs51IxuJPyvQ3MubuO/view?usp=drivesdk',
    icon: FileText,
  },
  {
    subject: 'Physics',
    url: 'https://drive.google.com/file/d/1OBCgZZrIzQK84tn9-ggWa42fsUFKThpn/view?usp=drivesdk',
    icon: GraduationCap,
  },
]

const classTenNotes = [
  {
    subject: 'Biology',
    url: 'https://drive.google.com/file/d/1ockFjm_CSzEAW64DMmwZxW9BGMHeA6x-/view?usp=drive_link',
    icon: BookOpenCheck,
  },
  {
    subject: 'Chemistry',
    url: 'https://drive.google.com/file/d/1sV80gtyCF-lxvzoBg0LDfmB3AR7_0YAF/view?usp=drive_link',
    icon: FileText,
  },
  {
    subject: 'Physics',
    url: 'https://drive.google.com/file/d/1hg3cC0ZlKYC5dD2TnMti1F7qEsplKtfp/view?usp=drive_link',
    icon: GraduationCap,
  },
]
export default function NotesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Study Resources"
        title="Notes for every class, in one place"
        description="Choose your class to find organised revision notes and study material prepared to support your learning."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Browse Notes"
          title="Class 9 & 10 Notes"
          description="Access study notes for Biology, Chemistry, and Physics. Other classes coming soon."
        />
        <div className="mt-12 grid gap-5 max-w-3xl mx-auto sm:grid-cols-2">
          {[
            { className: '9', notes: classNineNotes },
            { className: '10', notes: classTenNotes },
          ].map((classNotes, index) => (
            <Reveal delay={index * 0.1} key={classNotes.className}>
              <article
                id={`class-${classNotes.className}`}
                className="rounded-2xl border border-border glass p-6 sm:p-7"
              >
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <GraduationCap className="size-6 text-primary" aria-hidden="true" />
                  Class {classNotes.className} Notes
                </h2>
                <ul className="space-y-4">
                  {classNotes.notes.map(note => (
                    <li key={note.subject} className="text-primary">
                      <a
                        href={note.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-primary/10 bg-primary/5 p-4 text-primary-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                      >
                        <note.icon className="size-5 text-primary" aria-hidden="true" />
                        <span className="font-semibold text-primary">{note.subject} Notes</span>
                        <ArrowRight className="ml-auto size-4 text-primary" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Future class sections can be re-enabled here */}

      <TopIqReadyPromo
        title="Looking for more ways to get ready?"
        description="Visit TopIQReady.in to explore additional learning resources for your studies."
      />

      <CtaBand />
    </main>
  )
}
