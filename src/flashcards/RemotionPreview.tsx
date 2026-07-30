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
      <span className="motion-fallback-kicker">{compact ? 'Diagnóstico AECODE' : 'Mapa de comprensión'}</span>
      <strong>{compact ? 'Tu criterio es el resultado.' : 'Del modelo aislado al sistema que decide.'}</strong>
      <div className="motion-fallback-system" aria-hidden="true">
        {['Modelo', 'Contexto', 'Evidencia', 'Acción', 'Control'].map((item) => <span key={item}>{item}</span>)}
      </div>
    </div>
  )
}

export default function RemotionPreview({ variant, score = 0, levelScores = {} }: PreviewProps) {
  const playerRef = useRef<PlayerRef>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [playing, setPlaying] = useState(true)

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
      if (entry.isIntersecting) {
        playerRef.current?.play()
        setPlaying(true)
      } else {
        playerRef.current?.pause()
        setPlaying(false)
      }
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
  const coverage = {
    basico: levelScores.basico !== undefined,
    intermedio: levelScores.intermedio !== undefined,
    avanzado: levelScores.avanzado !== undefined,
    experto: levelScores.experto !== undefined,
  }

  const togglePlayback = () => {
    if (playing) playerRef.current?.pause()
    else playerRef.current?.play()
    setPlaying((current) => !current)
  }

  return (
    <PreviewBoundary>
      <div ref={containerRef} className="motion-stage" data-variant={variant} aria-label={variant === 'intro' ? 'Apertura animada del laboratorio' : 'Recap animado del resultado'}>
        <div className="motion-player">
          <Player
            ref={playerRef}
            component={FlashcardsCinematic}
            durationInFrames={variant === 'intro' ? FLASHCARDS_INTRO_DURATION : FLASHCARDS_RECAP_DURATION}
            compositionWidth={FLASHCARDS_WIDTH}
            compositionHeight={FLASHCARDS_HEIGHT}
            fps={FLASHCARDS_FPS}
            inputProps={{ variant, score, levelScores: scores, levelCoverage: coverage, assetBasePath: import.meta.env.BASE_URL }}
            autoPlay
            loop={variant === 'intro'}
            controls={false}
            acknowledgeRemotionLicense
            initiallyMuted
            clickToPlay={false}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
        <button className="motion-control" type="button" onClick={togglePlayback} aria-label={playing ? 'Pausar animación' : 'Reproducir animación'}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>{playing ? 'Pausar' : 'Reproducir'}
        </button>
      </div>
    </PreviewBoundary>
  )
}
