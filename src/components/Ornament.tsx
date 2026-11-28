import { cn } from '@/lib/utils'

/** Тонкая веточка-орнамент, используется как разделитель секций */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 24"
      fill="none"
      aria-hidden
      className={cn('h-6 w-40 text-accent', className)}
    >
      <path d="M4 12h152" stroke="currentColor" strokeWidth="0.75" />
      <g stroke="currentColor" strokeWidth="0.75" fill="none">
        <path d="M80 12c-6-8-14-9-18-8 2 5 9 8 18 8Z" />
        <path d="M80 12c6-8 14-9 18-8-2 5-9 8-18 8Z" />
        <path d="M80 12c-6 8-14 9-18 8 2-5 9-8 18-8Z" />
        <path d="M80 12c6 8 14 9 18 8-2-5-9-8-18-8Z" />
      </g>
      <circle cx="80" cy="12" r="2" fill="currentColor" />
    </svg>
  )
}

/** Большая ботаническая ветвь для фона главного экрана */
export function Branch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      aria-hidden
      className={cn('text-primary', className)}
    >
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M100 395C96 300 108 200 92 100 86 60 96 30 104 5" />
        {[
          [98, 340, -1],
          [100, 300, 1],
          [101, 255, -1],
          [100, 210, 1],
          [97, 165, -1],
          [93, 120, 1],
          [92, 80, -1],
          [97, 45, 1],
        ].map(([x, y, dir], i) => (
          <path
            key={i}
            d={`M${x} ${y}c${dir * 20}-6 ${dir * 42}-24 ${dir * 50}-44 c${dir * -24} 2 ${dir * -44} 18 ${dir * -50} 44Z`}
          />
        ))}
      </g>
    </svg>
  )
}
