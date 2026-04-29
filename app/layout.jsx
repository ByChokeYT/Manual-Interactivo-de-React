import './globals.css'
import localFont from 'next/font/local'

import { ThemeContextProvider } from '@/context/ThemeContext.jsx'
import ThemeProvider from '@/provider/ThemeProvider.jsx'

import { Header } from './components/Header.jsx'
import { Footer } from './components/Footer.jsx'
import { Stars } from './components/Stars.jsx'
import { BackToTop } from './components/BackToTop.jsx'
import { Suspense, lazy } from 'react'

const SITE_URL = 'https://reactjs.wiki'
const DEFAULT_TITLE = 'Manual de preguntas de React - ByChoke'
const DEFAULT_DESCRIPTION =
  'Aprende React con preguntas de entrevista y conceptos clave explicados en espanol con ejemplos practicos.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Manual de preguntas de React',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: 'Manual de preguntas de React',
  icons: {
    icon: [
      { url: '/favicon.ico', media: '(prefers-color-scheme: light)' },
      { url: '/favicon.dark.ico', media: '(prefers-color-scheme: dark)' },
    ],
  },
  alternates: {
    canonical: '/',
  },
  keywords: [
    'React',
    'preguntas de React',
    'entrevista React',
    'aprender React',
    'React en espanol',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: SITE_URL,
    siteName: 'Manual de preguntas de React',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'React.js Wiki - Preguntas y respuestas de React',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ByChokeYT',
    creator: '@ByChokeYT',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/og.jpg'],
  },
}

const displayFont = localFont({
  src: [{ path: '../assets/space-grotesk.bold.woff2', weight: '700' }],
  variable: '--font-display-local',
  display: 'swap',
})

export default async function RootLayout({ children }) {
  return (
    <html lang='es' suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className={`${displayFont.variable} app-shell overscroll-none`}>
        <ThemeContextProvider>
          <ThemeProvider>
            <div className='relative flex min-h-screen flex-col overflow-x-clip bg-[#fafbff] text-slate-900 dark:bg-[#0a0f1a] dark:text-slate-100'>
              {/* Background Accents */}
              <div className='pointer-events-none absolute inset-0 -z-10'>
                <div className='absolute -left-[10%] -top-[10%] h-[40%] w-[40%] rounded-full bg-blue-500/5 blur-[120px] dark:bg-blue-400/5' />
                <div className='absolute -right-[10%] bottom-[10%] h-[45%] w-[45%] rounded-full bg-indigo-500/5 blur-[120px] dark:bg-indigo-400/5' />
                <div className='absolute inset-0 opacity-[0.03] mix-blend-overlay dark:opacity-[0.05]' style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
              </div>
              <a href='#main-content' className='skip-link'>
                Saltar al contenido
              </a>
              <main
                id='main-content'
                tabIndex={-1}
                className='relative z-10 mx-auto block w-full max-w-6xl flex-1 px-5 pb-32 pt-3 md:px-8'
              >
                <Header>
                  <Suspense fallback={<Stars empty />}>
                    <Stars />
                  </Suspense>
                </Header>
                {children}
              </main>
              <Footer />
              <BackToTop />
            </div>
          </ThemeProvider>
        </ThemeContextProvider>
      </body>
    </html>
  )
}
