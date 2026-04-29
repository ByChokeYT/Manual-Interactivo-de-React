'use client'

import { useEffect } from 'react'

export function CodeBlockManager() {
  useEffect(() => {
    const copyToClipboard = async (text, button) => {
      try {
        await navigator.clipboard.writeText(text)
        const originalText = button.innerHTML
        button.innerHTML = '¡Copiado!'
        button.classList.add('bg-green-600', 'text-white')
        
        setTimeout(() => {
          button.innerHTML = originalText
          button.classList.remove('bg-green-600', 'text-white')
        }, 2000)
      } catch (err) {
        console.error('Falló al copiar: ', err)
      }
    }

    const preBlocks = document.querySelectorAll('pre')
    
    preBlocks.forEach(pre => {
      if (pre.querySelector('.copy-button')) return

      pre.style.position = 'relative'
      const button = document.createElement('button')
      button.className = 'copy-button absolute top-4 right-4 px-2 py-1 text-xs font-bold uppercase tracking-wider bg-slate-700/50 text-slate-300 rounded hover:bg-slate-600 transition-all opacity-0 group-hover:opacity-100'
      button.innerHTML = 'Copiar'
      
      // We need to add a group class to the pre for the hover effect
      pre.classList.add('group')

      button.onclick = () => {
        const code = pre.querySelector('code')?.innerText || pre.innerText
        copyToClipboard(code, button)
      }

      pre.appendChild(button)
    })
  }, [])

  return null
}
