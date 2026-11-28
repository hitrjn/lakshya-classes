import {
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  Trophy,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'

const registrationUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSdUBWGyq7NvOAaRZav8jp53mhcSkNeizOJxYoEtkCRJbuy_8w/viewform?usp=sharing&ouid=115886644858045959920'

export function LsatPromo() {
  return (
    <section
      id="lsat-2027"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12"
    >
      <Reveal className="relative overflow-hidden rounded-3xl border border-primary/30 glass glow-soft">
        <div className="aura pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,.85fr)] lg:p-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Trophy className="size-3.5" aria-hidden="true" />
              L-SAT 2027
            </span>

            <h2 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
              Lakshya Talent Search Exam
            </h2>
            <p className="mt-3 text-pretty text-lg font-semibold text-primary">
              Empowering dreams and building futures.
            </p>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              Welcome to the official registration form for L-SAT 2027,
              organized by Lakshya Classes (Founder &amp; Director: Vishal Kr.
              Mishra). Take the first step toward your academic goals and unlock
              up to a 100% scholarship along with exciting cash prizes and awards!
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
                className="rounded-full glow"
              >
                Register for L-SAT 2027
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
              <Button
                render={
                  <a
                    href="https://whatsapp.com/channel/0029Vb2Iylv4SpkOdEHvkf2n"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                variant="outline"
                size="lg"
                className="rounded-full"
              >
                Join our community
                <MessageCircle className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <p className="mt-5 text-sm text-muted-foreground">
              Fill out your details accurately below to secure your spot for the
              test this coming Sunday. Good luck!
            </p>
          </div>

          <div className="grid gap-3">
            <div className="rounded-2xl border border-border/70 bg-card/70 p-5">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-bold">Who can participate?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Students from 6th to 12th grade across CBSE, ICSE, and the
                    Bihar Board, covering Foundation, IIT-JEE, NEET, and Olympiad prep.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/70 p-5">
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-bold">Exam format</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    The exam is held every Sunday in-person, using pen-and-paper sessions.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/70 p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-bold">Exam centers</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Main office: Maharaja Hata, Gali No. 03, Ara, Bihar.
                    Branches are available in Patna, Ranchi, and Piro.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/70 p-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-bold">Need help?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Call or WhatsApp{' '}
                    <a className="font-semibold text-foreground hover:text-primary" href="tel:+917050147021">
                      7050147021
                    </a>{' '}
                    or{' '}
                    <a className="font-semibold text-foreground hover:text-primary" href="tel:+917050147022">
                      7050147022
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
