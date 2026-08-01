import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Essential20Intro,
  ESSENTIAL20_HEIGHT,
  ESSENTIAL20_INTRO_DURATION,
  ESSENTIAL20_INTRO_FPS,
  ESSENTIAL20_WIDTH,
} from '../video/Essential20/Essential20Intro'

type PreviewRuntime = {
  Player: typeof import('@remotion/player')['Player']
}

function MotionPoster({
  reason,
}: {
  reason: 'loading' | 'reduced' | 'limited' | 'error'
}) {
  const message = {
    loading: 'Preparando la secuencia…',
    reduced: 'Tu preferencia de movimiento está reducida.',
    limited: 'Mostramos una versión ligera para cuidar el rendimiento.',
    error: 'La secuencia no pudo cargarse. El recorrido sigue disponible.',
  }[reason]

  return (
    <div className="e20-motion-poster" role={reason === 'error' ? 'alert' : 'status'}>
      <div className="e20-motion-poster-mark" aria-hidden="true">
        <span>01</span>
        <i />
        <span>20</span>
      </div>
      <div>
        <span>Vista previa · 10 segundos</span>
        <h3>Pregunta. Elige. Comprende. Aplica.</h3>
        <p>{message}</p>
      </div>
      <ol aria-label="Resumen de la secuencia">
        <li><span>01</span>Pregunta</li>
        <li><span>02</span>Elige</li>
        <li><span>03</span>Comprende</li>
        <li><span>04</span>Aplica</li>
      </ol>
    </div>
  )
}

export function Essential20MotionPreview({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [runtime, setRuntime] = useState<PreviewRuntime>()
  const [failed, setFailed] = useState(false)
  const reducedMotion = useMemo(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
    [],
  )
  const limitedDevice = useMemo(() => {
    const navigatorWithMemory = navigator as Navigator & { deviceMemory?: number }
    return (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2) ||
      (navigatorWithMemory.deviceMemory !== undefined && navigatorWithMemory.deviceMemory <= 2)
  }, [])
  const usePoster = reducedMotion || limitedDevice

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    if (usePoster) return
    let active = true
    import('@remotion/player').then((playerModule) => {
      if (!active) return
      setRuntime({
        Player: playerModule.Player,
      })
    }).catch(() => {
      if (active) setFailed(true)
    })
    return () => {
      active = false
    }
  }, [usePoster])

  useEffect(() => {
    if (runtime) closeRef.current?.focus()
  }, [runtime])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = [...dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      )].filter((element) => element.getClientRects().length > 0)
      if (!focusable.length) {
        event.preventDefault()
        dialog.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    dialog.addEventListener('keydown', onKeyDown)
    return () => dialog.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const fallbackReason = failed
    ? 'error'
    : reducedMotion
      ? 'reduced'
      : limitedDevice
        ? 'limited'
        : 'loading'

  return createPortal((
    <div
      className="e20-motion-scrim"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="e20-motion-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="e20-motion-title"
        aria-describedby="e20-motion-description"
        tabIndex={-1}
      >
        <header>
          <div>
            <span>Apertura Remotion · bajo demanda</span>
            <h2 id="e20-motion-title">Cómo usar las flashcards</h2>
            <p id="e20-motion-description">Una secuencia breve para entrar en el ritmo: decidir, girar, comprender y transferir al contexto AEC.</p>
          </div>
          <button
            ref={closeRef}
            className="e20-icon-button"
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </header>

        <div className="e20-motion-frame">
          {runtime && !failed && !usePoster ? (
            <runtime.Player
              component={Essential20Intro}
              inputProps={{ assetBase: import.meta.env.BASE_URL }}
              durationInFrames={ESSENTIAL20_INTRO_DURATION}
              fps={ESSENTIAL20_INTRO_FPS}
              compositionWidth={ESSENTIAL20_WIDTH}
              compositionHeight={ESSENTIAL20_HEIGHT}
              controls
              autoPlay={false}
              loop={false}
              acknowledgeRemotionLicense
              className="e20-motion-player"
              style={{ width: '100%', aspectRatio: '16 / 9' }}
              errorFallback={() => <MotionPoster reason="error" />}
              renderLoading={() => <MotionPoster reason="loading" />}
            />
          ) : (
            <MotionPoster reason={fallbackReason} />
          )}
        </div>
        <footer>
          <span>Sin autoplay · sin loop · controles disponibles</span>
          <button className="e20-secondary-button" type="button" onClick={onClose}>Volver a la flashcard</button>
        </footer>
      </div>
    </div>
  ), document.body)
}
