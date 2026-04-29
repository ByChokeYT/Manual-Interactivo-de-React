import Link from 'next/link'
import { Pill } from './Pill.jsx'
import { IconArrowRight } from '@tabler/icons-react'

export function Card({ title, excerpt, slug, level, index = 0 }) {
  const staggerClass = index < 6 ? `stagger-${index + 1}` : ''

  return (
    <Link
      className={`question-card group relative z-10 flex h-full animate-premium-reveal ${staggerClass}`}
      href={slug}
    >
      <article className='flex h-full flex-col gap-y-4'>
        <div className='flex items-start justify-between'>
          <Pill level={level} />
        </div>
        <h2 className='font-display text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400'>
          {title}
        </h2>
        <p className='text-sm leading-relaxed text-slate-600 dark:text-slate-400'>
          {excerpt}
        </p>
        <p className='mt-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-blue-600 transition-all duration-300 group-hover:gap-3 dark:text-blue-400'>
          Abrir respuesta
          <IconArrowRight
            className='transition-transform duration-300 group-hover:translate-x-1'
            size={16}
            aria-hidden='true'
          />
        </p>
      </article>
    </Link>
  )
}
