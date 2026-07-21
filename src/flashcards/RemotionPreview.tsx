import { Component, useEffect, useRef, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Player } from '@remotion/player'
import type { PlayerRef } from '@remotion/player'
import {
  FLASHCARDS_FPS,
  FLASHCARDS_HEIGHT,
  FLASHCARDS_INTRO_DURATION,
  FLASHCARDS_RECAP_DURATION,
  FLASHCARDS_WIDTH,
  FlashcardsCinematic,
} from '../video/Flashcards/FlashcardsCinematic'
import type { Level } from './types'

interface PreviewProps {
  variant: 'intro' | 'recap'
  score?: number
  levelScores?: Partial<Record<Level, number>>
}

class PreviewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(_error: Error, _info: ErrorInfo) { /* poster fallback below */ }
  render() {
    if (this.state.failed) return <StaticPoster compact />
    return this.props.children
  }
}

function StaticPoster({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`motion-fallback${compact ? ' is-compact' : ''}`} role="img" aria-label="20 conceptos de IA organizados en cuatro niveles">
      <span className="motion-fallback-kicker">20 conceptos · 4 niveles</span>
      <strong>{compact ? 'Tu criterio es el resultado.' : 'Entender antes de automatizar.'}</strong>
      <div className="motion-fallback-track" aria-hidden="true"><span /></div>
    </div>
  )
}

export default function RemotionPreview({ variant, score = 0, levelScores = {} }: PreviewProps) {
  const playerRef = useRef<PlayerRef>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const node = containerRef.current
    if (!node || reducedMotion) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) playerRef.current?.play()
      else playerRef.current?.pause()
    }, { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [reducedMotion])

  if (reducedMotion) return <StaticPoster compact={variant === 'recap'} />

  const scores = {
    basico: levelScores.basico ?? 0,
    intermedio: levelScores.intermedio ?? 0,
    avanzado: levelScores.avanzado ?? 0,
    experto: levelScores.experto ?? 0,
  }

  return (
    <PreviewBoundary>
      <div ref={containerRef} className="motion-stage" aria-label={variant === 'intro' ? 'Apertura animada del laboratorio' : 'Recap animado del resultado'}>
        <Player
          ref={playerRef}
          component={FlashcardsCinematic}
          durationInFrames={variant === 'intro' ? FLASHCARDS_INTRO_DURATION : FLASHCARDS_RECAP_DURATION}
          compositionWidth={FLASHCARDS_WIDTH}
          compositionHeight={FLASHCARDS_HEIGHT}
          fps={FLASHCARDS_FPS}
          inputProps={{ variant, score, levelScores: scores, assetBasePath: import.meta.env.BASE_URL }}
          autoPlay
          loop={variant === 'intro'}
          controls
          initiallyMuted
          showVolumeControls={false}
          allowFullscreen
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </PreviewBoundary>
  )
}
