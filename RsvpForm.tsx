import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type State = 'idle' | 'pending' | 'success' | 'error'

const DRINKS = ['Красное вино', 'Белое вино', 'Шампанское', 'Крепкие напитки', 'Без алкоголя']

export function RsvpForm() {
  const [state, setState] = useState<State>('idle')
  const [attending, setAttending] = useState<'Приду' | 'Не смогу'>('Приду')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const data = new FormData(event.currentTarget)
    const body = new URLSearchParams()
    const drinks: string[] = []
    data.forEach((value, key) => {
      if (key === 'drinks') drinks.push(String(value))
      else body.append(key, String(value))
    })
    body.append('drinks', drinks.join(', '))
    setState('pending')
    try {
      const response = await fetch('/rsvp-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      if (/\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Form handling is unavailable')
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-lg border bg-card px-6 py-12 text-center"
      >
        <CheckCircle2 className="size-10 text-primary" aria-hidden />
        <p className="font-display text-3xl">Спасибо за ответ!</p>
        <p className="max-w-sm text-muted-foreground">
          {attending === 'Приду'
            ? 'Мы получили ваше подтверждение и очень ждём встречи.'
            : 'Жаль, что вы не сможете прийти. Спасибо, что сообщили заранее.'}
        </p>
        <Button variant="outline" onClick={() => setState('idle')}>
          Отправить ещё один ответ
        </Button>
      </div>
    )
  }

  return (
    <form
      name="rsvp"
      method="POST"
      action="/rsvp-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error') setState('idle')
      }}
      className="rounded-lg border bg-card p-6 text-left sm:p-8"
    >
      <input type="hidden" name="form-name" value="rsvp" />
      <p hidden>
        <label>
          Не заполняйте
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={state === 'pending'} className="grid gap-6">
        <legend className="sr-only">Подтверждение присутствия</legend>

        <div className="grid gap-2">
          <Label htmlFor="rsvp-name">Имя и фамилия</Label>
          <Input
            id="rsvp-name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            placeholder="Как к вам обращаться"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="rsvp-phone">Телефон</Label>
          <Input
            id="rsvp-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            placeholder="+7 (000) 000-00-00"
          />
        </div>

        <div className="grid gap-3">
          <span className="text-sm font-medium">Вы придёте?</span>
          <div className="grid grid-cols-2 gap-3">
            {(['Приду', 'Не смогу'] as const).map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring motion-reduce:transition-none"
              >
                <input
                  type="radio"
                  name="attendance"
                  value={option}
                  checked={attending === option}
                  onChange={() => setAttending(option)}
                  className="sr-only"
                />
                {option === 'Приду' ? 'С радостью приду' : 'К сожалению, не смогу'}
              </label>
            ))}
          </div>
        </div>

        {attending === 'Приду' && (
          <>
            <div className="grid gap-2">
              <Label htmlFor="rsvp-guests">Сколько человек, включая вас</Label>
              <Input
                id="rsvp-guests"
                name="guests"
                type="number"
                min={1}
                max={10}
                defaultValue={1}
                className="w-28"
              />
            </div>

            <div className="grid gap-3">
              <span className="text-sm font-medium">Что предпочитаете из напитков?</span>
              <div className="flex flex-wrap gap-2">
                {DRINKS.map((drink) => (
                  <label
                    key={drink}
                    className="cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-accent-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring motion-reduce:transition-none"
                  >
                    <input type="checkbox" name="drinks" value={drink} className="sr-only" />
                    {drink}
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="grid gap-2">
          <Label htmlFor="rsvp-message">Пожелания или комментарий</Label>
          <Textarea
            id="rsvp-message"
            name="message"
            maxLength={1500}
            rows={3}
            placeholder="Аллергии, пожелания по меню, тёплые слова…"
          />
        </div>

        <Button type="submit" size="lg" className="w-full">
          {state === 'pending' ? (
            <>
              <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden />
              Отправляем…
            </>
          ) : (
            'Отправить ответ'
          )}
        </Button>

        {state === 'error' && (
          <p role="alert" className="text-center text-sm text-destructive">
            Не удалось отправить ответ. Данные сохранены в форме — попробуйте ещё раз чуть позже.
          </p>
        )}
      </fieldset>
    </form>
  )
}
