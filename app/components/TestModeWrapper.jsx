'use client'

import { useState } from 'react'
import { IconEye, IconEyeOff } from '@tabler/icons-react'

export function TestModeWrapper({ htmlContent }) {
  const [isRevealed, setIsRevealed] = useState(false)

  return (
    <div className='relative'>
      <div
        className={`prose max-w-none pb-4 transition-all duration-700 ease-in-out ${
          !isRevealed ? 'blur-xl select-none pointer-events-none opacity-40 scale-[0.99]' : 'blur-0 opacity-100 scale-100'
        } [&>hr]:hidden [&>h1]:text-3xl [&>h1]:font-bold [&>h1]:text-blue-900 [&>h1]:pb-8 [&>p]:pb-6 [&>p]:text-lg md:[&>p]:text-xl [&>p>strong]:bg-yellow-50 dark:[&>p>strong]:bg-yellow-950 [&_a]:text-blue-700 dark:[&_a]:text-blue-300 [&_a:hover]:underline [&>ul>li]:list-disc [&>ul]:text-lg md:[&>ul]:text-xl [&>ul]:text-blue-900 dark:[&>ul]:text-blue-200 [&>ul]:pb-4 [&>ul>li]:ml-5 [&>ul]:space-y-3 [&>pre]:overflow-x-auto [&>pre]:rounded-xl [&>pre]:text-white [&>pre]:mb-8 [&>pre]:p-8 [&>pre]:bg-slate-800`}
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
      
      {!isRevealed && (
        <div className='absolute inset-0 z-20 flex items-center justify-center'>
          <button
            onClick={() => setIsRevealed(true)}
            className='group flex flex-col items-center gap-4 rounded-3xl border border-white/20 bg-white/10 p-8 text-slate-900 shadow-2xl backdrop-blur-md transition-all hover:bg-white/20 dark:text-white'
          >
            <div className='flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-110'>
              <IconEye size={32} />
            </div>
            <div className='text-center'>
              <p className='text-xl font-bold'>¿Sabes la respuesta?</p>
              <p className='text-sm opacity-80'>Haz clic para revelar y comprobar</p>
            </div>
          </button>
        </div>
      )}

      {isRevealed && (
        <button
          onClick={() => setIsRevealed(false)}
          className='fixed bottom-8 right-8 z-50 flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md transition-all hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/20'
          aria-label='Ocultar respuesta'
        >
          <IconEyeOff size={16} />
          Modo Test
        </button>
      )}
    </div>
  )
}
