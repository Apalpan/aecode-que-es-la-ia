import { lazy, Suspense, useEffect, useState } from 'react'

const MasterclassDeck = lazy(() => import('./masterclass/MasterclassDeck'))
const FlashcardLab = lazy(() => import('./flashcards/FlashcardLab'))
const Essential20Deck = lazy(() => import('./essential20/Essential20Deck'))

function currentSlide(hash: string): number {
  const m = hash.match(/(\d+)\s*$/)
  const n = m ? parseInt(m[1], 10) : 1
  return Number.isFinite(n) && n > 0 ? n : 1
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const isEssentials = hash.startsWith('#/ia/esenciales')
  const isFlashcards = hash.startsWith('#/flashcards')

  useEffect(() => {
    const onHash = () => setHash(location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.deck = isEssentials ? 'essentials' : isFlashcards ? 'flashcards' : 'masterclass'
    try {
      const savedTheme = localStorage.getItem('aecode-ia-theme')
      const savedEssentialTheme = localStorage.getItem('aecode.ia.essentials.theme')
      const theme = isEssentials
        ? savedEssentialTheme === 'dark' || savedEssentialTheme === 'light'
          ? savedEssentialTheme
          : 'light'
        : savedTheme === 'dark' || savedTheme === 'light'
          ? savedTheme
          : 'light'
      document.documentElement.dataset.theme = theme
      if (isEssentials) document.documentElement.dataset.e20Theme = theme
      else delete document.documentElement.dataset.e20Theme
      document.documentElement.style.colorScheme = theme
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0E1121' : '#F5F5F6')
    } catch { /* ignore */ }
  }, [isEssentials, isFlashcards])

  if (isEssentials) {
    return (
      <Suspense fallback={<div className="route-loading" role="status">Preparando 20 conceptos esenciales…</div>}>
        <Essential20Deck key={hash} hash={hash} />
      </Suspense>
    )
  }

  if (isFlashcards) {
    return (
      <Suspense fallback={<div className="route-loading" role="status">Preparando laboratorio…</div>}>
        <FlashcardLab key={hash} hash={hash} />
      </Suspense>
    )
  }

  return (
    <Suspense fallback={<div className="route-loading" role="status">Preparando presentación…</div>}>
      <MasterclassDeck key={hash} initialSlide={currentSlide(hash)} initialRoute={hash} />
    </Suspense>
  )
}
