import { lazy, Suspense, useEffect, useState } from 'react'
import Deck from './deck/Deck'
import { iaSesion0 } from './slides/slides'

const FlashcardLab = lazy(() => import('./flashcards/FlashcardLab'))

function currentSlide(hash: string): number {
  const m = hash.match(/(\d+)\s*$/)
  const n = m ? parseInt(m[1], 10) : 1
  return Number.isFinite(n) && n > 0 ? n : 1
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const isFlashcards = hash.startsWith('#/flashcards')

  useEffect(() => {
    const onHash = () => setHash(location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.deck = isFlashcards ? 'flashcards' : 'ia'
    try {
      if (!localStorage.getItem('aecode-ia-theme')) {
        const defaultTheme = isFlashcards ? 'light' : 'dark'
        document.documentElement.dataset.theme = defaultTheme
        document.documentElement.style.colorScheme = defaultTheme
      }
    } catch { /* ignore */ }
  }, [isFlashcards])

  if (isFlashcards) {
    return (
      <Suspense fallback={<div className="route-loading" role="status">Preparando laboratorio…</div>}>
        <FlashcardLab key={hash} hash={hash} />
      </Suspense>
    )
  }

  return <Deck key={iaSesion0.slug} deck={iaSesion0} initialSlide={currentSlide(hash)} />
}
