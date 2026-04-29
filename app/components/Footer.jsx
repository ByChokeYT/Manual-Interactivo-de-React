import {
  IconHeartFilled,
  IconMessagePlus,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandCodepen,
  IconMail,
  IconWorld,
} from '@tabler/icons-react'

export async function Footer() {
  return (
    <footer
      className='mt-14 w-full animate-fade-in animate-duration-700'
      role='contentinfo'
    >
      <section className='mx-auto max-w-6xl px-4'>

      </section>

      <div className='mt-6 border-t border-slate-200/80 py-5 dark:border-slate-800'>
        <section className='mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 md:flex-row'>
          <div className='flex flex-col items-center gap-4 md:items-start'>
            <p className='flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400'>
              Desarrollado con
              <IconHeartFilled
                size={12}
                className='text-rose-500'
                aria-hidden='true'
              />
              por{' '}
              <a
                className='font-bold text-slate-700 underline decoration-blue-400/40 underline-offset-3 transition-colors hover:text-blue-600 hover:decoration-blue-400 dark:text-slate-300 dark:hover:text-blue-400'
                href='https://cvbychoke.netlify.app/'
                target='_blank'
                rel='noreferrer'
              >
                Jose Luis Choquevillca
              </a>
            </p>
            
            <div className='flex flex-wrap justify-center gap-3 md:justify-start'>
              <a href='mailto:choque151.jlc@gmail.com' title='Correo Corporativo' className='text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors'>
                <IconMail size={18} />
              </a>
              <a href='https://www.linkedin.com/in/jose-luis-choquevillca/' target='_blank' rel='noreferrer' title='LinkedIn' className='text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors'>
                <IconBrandLinkedin size={18} />
              </a>
              <a href='https://github.com/ByChokeYT' target='_blank' rel='noreferrer' title='GitHub' className='text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors'>
                <IconBrandGithub size={18} />
              </a>
              <a href='https://codepen.io/ByChokeYT' target='_blank' rel='noreferrer' title='CodePen' className='text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors'>
                <IconBrandCodepen size={18} />
              </a>
              <a href='https://bychokeportafolio.netlify.app/' target='_blank' rel='noreferrer' title='Portafolio' className='text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors'>
                <IconWorld size={18} />
              </a>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 md:items-end'>
          </div>
        </section>
      </div>
    </footer>
  )
}
