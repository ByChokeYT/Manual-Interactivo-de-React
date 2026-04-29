import { IconUser, IconExternalLink, IconMail } from '@tabler/icons-react'

export function AuthorHero() {
  return (
    <div className='relative overflow-hidden rounded-3xl border border-white/20 bg-white/5 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 md:p-8 lg:p-10'>
      {/* Decorative Background Elements */}
      <div className='absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl' />
      <div className='absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl' />

      <div className='relative flex flex-col items-start gap-6 md:flex-row md:items-center'>
        <div className='flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-indigo-600 p-0.5 shadow-xl shadow-blue-500/20 md:h-24 md:w-24'>
          <div className='flex h-full w-full items-center justify-center rounded-[14px] bg-slate-950 text-white'>
            <IconUser size={40} className='md:size-12' />
          </div>
        </div>

        <div className='flex-1'>
          <div className='flex flex-wrap items-center gap-3 pb-1'>
            <h1 className='font-display text-2xl font-bold text-slate-900 dark:text-white md:text-3xl lg:text-4xl'>
              Jose Luis Choquevillca
            </h1>
            <span className='rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'>
              Software Engineer
            </span>
          </div>
          <p className='max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg'>
            Curador y desarrollador de esta guía interactiva. Mi objetivo es ayudarte a dominar React con conceptos claros, ejemplos prácticos y una preparación real para tus próximas entrevistas técnicas.
          </p>

          <div className='mt-6 flex flex-wrap gap-4'>
            <a
              href='https://cvbychoke.netlify.app/'
              target='_blank'
              rel='noreferrer'
              className='flex items-center gap-2 text-sm font-bold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300'
            >
              Ver Portfolio <IconExternalLink size={16} />
            </a>
            <a
              href='mailto:choque151.jlc@gmail.com'
              className='flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            >
              Contacto <IconMail size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
