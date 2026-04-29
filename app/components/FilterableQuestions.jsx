'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ReadStatusItem } from './ReadStatusItem.jsx'
import { Pill } from './Pill.jsx'

export function FilterableQuestions({ groupedQuestions, showReadStatus }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'Todas' },
    { id: 'beginner', label: 'Básico' },
    { id: 'intermediate', label: 'Intermedio' },
    { id: 'expert', label: 'Experto' },
    { id: 'errors', label: 'Errores' }
  ]

  const filteredGroups = useMemo(() => {
    if (activeFilter === 'all') return groupedQuestions
    return groupedQuestions.filter(group => group.id === activeFilter)
  }, [activeFilter, groupedQuestions])

  return (
    <div className='space-y-10'>
      {/* Filter Tabs */}
      <div className='flex flex-wrap gap-2 pb-2'>
        {filters.map(filter => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 ${
              activeFilter === filter.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-105'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className='space-y-10 min-h-[300px]'>
        {filteredGroups.length > 0 ? (
          filteredGroups.map(category => (
            <section key={category.id} className='animate-premium-reveal'>
              <div className='mb-4 flex items-center justify-between gap-3'>
                {category.level !== undefined ? (
                  <Pill level={category.level} />
                ) : (
                  <h3 className='font-display text-xl font-bold text-slate-900 dark:text-white md:text-2xl'>
                    {category.label}
                  </h3>
                )}
                <span className='rounded-full border border-slate-300/80 bg-white/70 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-500/60 dark:bg-slate-800/65 dark:text-slate-200'>
                  {category.questions.length}
                </span>
              </div>

              <ul className='questions-list'>
                {category.questions.map(({ id, text }) => (
                  <li key={id}>
                    {showReadStatus ? (
                      <ReadStatusItem id={id} text={text} />
                    ) : (
                      <Link
                        className='question-row leading-snug text-slate-800 dark:text-slate-100'
                        href={`/${id}/#content`}
                      >
                        {text}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))
        ) : (
          <div className='py-20 text-center text-slate-500'>
            <p>No hay preguntas en esta categoría.</p>
          </div>
        )}
      </div>
    </div>
  )
}
