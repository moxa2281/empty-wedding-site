import { useEffect, useState } from 'react'

type Parts = { days: number; hours: number; minutes: number; seconds: number }

function diff(target: number): Parts | null {
  const ms = target - Date.now()
  if (ms <= 0) return null
  const s = Math.floor(ms / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}

function plural(n: number, forms: [string, string, string]) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1]
  return forms[2]
}

export function Countdown({ dateISO }: { dateISO: string }) {
  // Время считается только в браузере, чтобы не было расхождений с серверным HTML
  const [parts, setParts] = useState<Parts | null | undefined>(undefined)

  useEffect(() => {
    const target = new Date(dateISO).getTime()
    setParts(diff(target))
    const id = setInterval(() => setParts(diff(target)), 1000)
    return () => clearInterval(id)
  }, [dateISO])

  if (parts === null) {
    return <p className="font-display text-2xl italic">Этот день настал!</p>
  }

  const items: Array<[number | undefined, [string, string, string]]> = [
    [parts?.days, ['день', 'дня', 'дней']],
    [parts?.hours, ['час', 'часа', 'часов']],
    [parts?.minutes, ['минута', 'минуты', 'минут']],
    [parts?.seconds, ['секунда', 'секунды', 'секунд']],
  ]

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-6" aria-label="До свадьбы осталось" role="timer">
      {items.map(([value, forms], i) => (
        <div key={i} className="flex min-w-16 flex-col items-center">
          <span className="font-display text-4xl tabular-nums sm:text-5xl">
            {value === undefined ? '—' : String(value).padStart(2, '0')}
          </span>
          <span className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
            {plural(value ?? 0, forms)}
          </span>
        </div>
      ))}
    </div>
  )
}
