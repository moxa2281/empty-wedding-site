import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Clock, MapPin, Phone } from 'lucide-react'

import { Countdown } from '@/components/Countdown'
import { Branch, Sprig } from '@/components/Ornament'
import { RsvpForm } from '@/components/RsvpForm'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { wedding } from '@/content/wedding'

export const Route = createFileRoute('/')({
  component: Home,
})

const NAV = [
  { href: '#invitation', label: 'Приглашение' },
  { href: '#schedule', label: 'Программа' },
  { href: '#venue', label: 'Место' },
  { href: '#dress-code', label: 'Дресс-код' },
  { href: '#rsvp', label: 'Ответ' },
]

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 flex flex-col items-center gap-3 text-center">
      <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl font-medium sm:text-5xl">{title}</h2>
      <Sprig />
    </div>
  )
}

function FloatingPetals() {
  return (
    <div className="petal-layer" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className={`petal petal-${i + 1}`}
        />
      ))}
    </div>
  )
}

function useScrollFlowerMotion() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.decor-section')
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view')
          } else {
            entry.target.classList.remove('is-in-view')
          }
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
}

function ScrollFlowerDecor() {
  return (
    <div className="scroll-flower-decor" aria-hidden="true">
      <img className="scroll-flower-left" src="/floral-frame.png" alt="" />
      <img className="scroll-flower-right" src="/floral-frame.png" alt="" />
    </div>
  )
}

function Home() {
  useScrollFlowerMotion()

  return (
    <div className="wedding-page min-h-screen overflow-x-hidden">
      <FloatingPetals />
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/85 backdrop-blur">
        <nav
          aria-label="Разделы сайта"
          className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6"
        >
          <a href="#top" className="font-display text-xl whitespace-nowrap">
            {wedding.partnerOne[0]} & {wedding.partnerTwo[0]}
          </a>
          <ul className="hidden gap-6 text-sm text-muted-foreground md:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-foreground motion-reduce:transition-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild size="sm">
            <a href="#rsvp">Подтвердить</a>
          </Button>
        </nav>
      </header>

      <main id="top">
        {/* Главный экран */}
        <section className="hero-section relative flex min-h-[88vh] items-center justify-center px-4 py-20 sm:px-6">
          <img className="hero-florals" src="/floral-frame.png" alt="" aria-hidden="true" />
          <Branch className="hero-branch pointer-events-none absolute top-10 -left-10 h-[70vh] opacity-15 sm:left-6" />
          <Branch className="hero-branch pointer-events-none absolute -right-10 bottom-0 h-[60vh] rotate-180 opacity-15 sm:right-6" />
          <div className="hero-content relative flex flex-col items-center gap-8 text-center">
            <span className="text-xs tracking-[0.4em] text-muted-foreground uppercase">
              Приглашаем на нашу свадьбу
            </span>
            <h1 className="wedding-names text-6xl leading-[1.05] font-medium sm:text-8xl">
              {wedding.partnerOne}
              <span className="my-2 block text-4xl text-accent italic sm:text-6xl">&</span>
              {wedding.partnerTwo}
            </h1>
            <p className="hero-love-note">Один день · одна история · целая жизнь вместе</p>
            <Sprig className="w-56" />
            <div className="hero-date-card flex flex-col gap-1">
              <p className="font-display text-3xl sm:text-4xl">{wedding.dateLabel}</p>
              <p className="text-sm tracking-widest text-muted-foreground uppercase">
                {wedding.dateSubLabel} · {wedding.city}
              </p>
            </div>
            <Countdown dateISO={wedding.dateISO} />
            <span className="hero-bottom-note">Будем счастливы разделить этот день с вами</span>
          </div>
        </section>

        {/* Приглашение */}
        <section id="invitation" className="decor-section invitation-section scroll-mt-16 bg-secondary/60 px-4 py-24 sm:px-6">\n          <ScrollFlowerDecor />
          <div className="mx-auto max-w-reading text-center">
            <SectionTitle eyebrow="Приглашение" title={wedding.invitation.title} />
            <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
              {wedding.invitation.text.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-10 font-display text-2xl italic">
              {wedding.invitation.signature}
            </p>
          </div>
        </section>

        {/* Программа дня */}
        <section id="schedule" className="decor-section schedule-section scroll-mt-16 px-4 py-24 sm:px-6">\n          <ScrollFlowerDecor />
          <div className="mx-auto max-w-reading">
            <SectionTitle eyebrow="Программа дня" title="Как пройдёт праздник" />
            <ol className="relative mx-auto max-w-md border-l border-border pl-8">
              {wedding.schedule.map((item) => (
                <li key={item.time} className="relative pb-10 last:pb-0">
                  <span className="absolute top-2 -left-[37px] size-[9px] rounded-full bg-accent ring-4 ring-background" />
                  <p className="flex items-center gap-2 text-sm tracking-widest text-muted-foreground">
                    <Clock className="size-3.5" aria-hidden />
                    {item.time}
                  </p>
                  <h3 className="mt-1 font-display text-3xl">{item.title}</h3>
                  <p className="text-muted-foreground">{item.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Место */}
        <section id="venue" className="venue-section scroll-mt-16 bg-primary px-4 py-24 text-primary-foreground sm:px-6">
          <div className="mx-auto flex max-w-reading flex-col items-center gap-6 text-center">
            <span className="text-xs tracking-[0.3em] uppercase opacity-70">Место проведения</span>
            <MapPin className="size-8 text-accent" aria-hidden />
            <h2 className="font-display text-4xl font-medium sm:text-5xl">{wedding.venue.name}</h2>
            <p className="text-lg opacity-90">{wedding.venue.address}</p>
            <p className="max-w-md opacity-75">{wedding.venue.description}</p>
            <Button asChild variant="secondary" size="lg">
              <a href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">
                Открыть на карте
              </a>
            </Button>
          </div>
        </section>

        {/* Дресс-код */}
        <section id="dress-code" className="decor-section dress-section scroll-mt-16 px-4 py-24 sm:px-6">\n          <ScrollFlowerDecor />
          <div className="mx-auto max-w-reading text-center">
            <SectionTitle eyebrow="Дресс-код" title="Цвета праздника" />
            <p className="mx-auto max-w-md text-lg text-foreground/85">{wedding.dressCode.text}</p>
            <ul className="mt-10 flex flex-wrap justify-center gap-6">
              {wedding.dressCode.colors.map((color) => (
                <li key={color.hex} className="flex flex-col items-center gap-2">
                  <span
                    className="size-16 rounded-full border border-border shadow-sm"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-sm text-muted-foreground">{color.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Вопросы */}
        <section className="decor-section details-section bg-secondary/60 px-4 py-24 sm:px-6">\n          <ScrollFlowerDecor />
          <div className="mx-auto max-w-reading">
            <SectionTitle eyebrow="Детали" title="Важные мелочи" />
            <Accordion type="single" collapsible className="mx-auto max-w-xl">
              {wedding.details.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="font-display text-xl">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* RSVP */}
        <section id="rsvp" className="decor-section rsvp-section scroll-mt-16 px-4 py-24 sm:px-6">\n          <ScrollFlowerDecor />
          <div className="mx-auto max-w-xl">
            <SectionTitle eyebrow="Подтверждение" title="Вы будете с нами?" />
            <p className="mb-8 text-center text-muted-foreground">
              Пожалуйста, ответьте до {wedding.rsvp.deadlineLabel}, чтобы мы успели всё подготовить.
            </p>
            <RsvpForm />
          </div>
        </section>

        {/* Контакты */}
        <section className="border-t px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-reading text-center">
            <h2 className="mb-8 font-display text-3xl">Остались вопросы?</h2>
            <ul className="grid gap-6 sm:grid-cols-2">
              {wedding.contacts.map((c) => (
                <li key={c.role + c.name} className="flex flex-col items-center gap-1">
                  <span className="text-xs tracking-widest text-muted-foreground uppercase">
                    {c.role}
                  </span>
                  <span className="font-display text-2xl">{c.name}</span>
                  <a
                    href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}
                    className="flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"
                  >
                    <Phone className="size-3.5" aria-hidden />
                    {c.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-primary px-4 py-12 text-center text-primary-foreground">
        <p className="font-display text-3xl">
          {wedding.partnerOne} & {wedding.partnerTwo}
        </p>
        <p className="mt-2 text-sm opacity-70">{wedding.dateLabel}</p>
      </footer>
    </div>
  )
}
