import type { CSSProperties, ReactNode } from 'react'
import { Img, Interactive, useRemotionEnvironment } from 'remotion'
import type {
  BridgeCheckpoint,
  BridgeConfidence,
  BridgeResponse,
  BridgeSelection,
} from './types'
import './bridges.css'

type BridgeSceneProps = {
  bridge: BridgeCheckpoint
  questionIndex: number
  response?: BridgeResponse
  progress: number
  logoSrc: string
  timerSeconds?: number
  score: number
  completed: number
  studioInteractive?: boolean
  onSelect?: (selection: BridgeSelection) => void
  onReveal?: () => void
  onConfidence?: (confidence: BridgeConfidence) => void
  onNext?: () => void
  onPrevious?: () => void
  onReset?: () => void
  onStartTimer?: () => void
}

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const phase = (progress: number, start: number, end: number) => clamp((progress - start) / Math.max(.001, end - start))

function StudioRegion({
  enabled,
  name,
  style,
  children,
}: {
  enabled: boolean
  name: string
  style?: CSSProperties
  children: ReactNode
}) {
  const environment = useRemotionEnvironment()
  if (enabled && environment.isStudio) {
    return <Interactive.Div name={name} style={style}>{children}</Interactive.Div>
  }
  return <div style={style}>{children}</div>
}

const confidenceItems: Array<{ id: BridgeConfidence; key: string; label: string; hint: string }> = [
  { id: 'sure', key: 'S', label: 'Seguro', hint: 'Podía explicarlo' },
  { id: 'unsure', key: 'D', label: 'Dudé', hint: 'Necesito practicar' },
  { id: 'guess', key: 'A', label: 'Adiviné', hint: 'Era nuevo' },
]

export function BridgeScene({
  bridge,
  questionIndex,
  response,
  progress,
  logoSrc,
  timerSeconds,
  score,
  completed,
  studioInteractive = false,
  onSelect,
  onReveal,
  onConfidence,
  onNext,
  onPrevious,
  onReset,
  onStartTimer,
}: BridgeSceneProps) {
  const { isRendering } = useRemotionEnvironment()
  const question = bridge.questions[questionIndex] ?? bridge.questions[0]
  const revealed = Boolean(response?.revealed)
  const canInteract = Boolean(onSelect)
  const enter = phase(progress, 0, .24)
  const contentEnter = phase(progress, .08, .42)
  const selectedOption = question.options.find((option) => option.id === response?.selectedId)
  const status = !response
    ? 'Elige una alternativa. La respuesta no se revelará automáticamente.'
    : !revealed
      ? 'Alternativa registrada. Presiona Enter o Revelar análisis.'
      : response.correct
        ? 'Respuesta correcta. Revisa el análisis y declara tu confianza.'
        : response.selectedId === 'unknown'
          ? 'Marcaste No lo sé. Usa el análisis para construir la regla mental.'
          : 'Respuesta por reforzar. Compara el distractor con la regla correcta.'

  return (
    <section className="bridge-frame" aria-label={`Puente ${bridge.number}: ${bridge.title}`} data-bridge-id={bridge.id}>
      <div className="bridge-grid" aria-hidden="true" />
      <header className="bridge-header" style={{ opacity: enter, translate: `0 ${(1 - enter) * 14}px` }}>
        {isRendering
          ? <Img src={logoSrc} width="154" height="54" alt="AECODE" />
          // The Remotion Img component requires a Sequence context and cannot mount in the standalone web deck.
          // eslint-disable-next-line @remotion/warn-native-media-tag
          : <img src={logoSrc} width="154" height="54" alt="AECODE" />}
        <div className="bridge-progress-line" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => <i key={index} data-active={index < bridge.number || undefined} />)}
        </div>
        <div className="bridge-header-meta">
          <b>PUENTE {String(bridge.number).padStart(2, '0')} / 08</b>
          <span>{completed}/32 respondidas · {score}%</span>
        </div>
      </header>

      <StudioRegion
        enabled={studioInteractive}
        name={`Puente ${bridge.number} · Encabezado`}
        style={{ position: 'absolute', left: 88, right: 88, top: 122, opacity: contentEnter }}
      >
        <div className="bridge-kicker">RECUPERA · CONTRASTA · EXPLICA · TRANSFIERE</div>
        <div className="bridge-title-row">
          <div>
            <h1>{bridge.title}</h1>
            <p>{bridge.objective}</p>
          </div>
          <div className="bridge-question-progress" aria-label={`Pregunta ${questionIndex + 1} de 4`}>
            <strong>{String(questionIndex + 1).padStart(2, '0')}</strong>
            <span>/ 04</span>
          </div>
        </div>
      </StudioRegion>

      <main className="bridge-question-shell" style={{ opacity: contentEnter, translate: `0 ${(1 - contentEnter) * 18}px` }}>
        <div className="bridge-question-head">
          <div>
            <span>{question.kind === 'recall' ? 'RECUPERACIÓN' : question.kind === 'contrast' ? 'CONTRASTE' : question.kind === 'mechanism' ? 'MECANISMO' : 'TRANSFERENCIA AEC'}</span>
            <h2>{question.prompt}</h2>
          </div>
          <div className="bridge-timer">
            <button type="button" onClick={onStartTimer} disabled={!canInteract} aria-label="Iniciar temporizador de 30 segundos">
              {timerSeconds === undefined ? '30s' : `${timerSeconds}s`}
            </button>
            <small>{timerSeconds === undefined ? 'T · pensar' : timerSeconds === 0 ? 'Tiempo' : 'reflexión'}</small>
          </div>
        </div>

        <div className="bridge-options" role="group" aria-label="Alternativas">
          {question.options.map((option, index) => {
            const selected = response?.selectedId === option.id
            const correct = option.id === question.correctId
            const state = revealed ? (correct ? 'correct' : selected ? 'wrong' : 'review') : selected ? 'selected' : undefined
            return (
              <button
                key={option.id}
                type="button"
                className="bridge-option"
                data-state={state}
                aria-pressed={selected}
                disabled={!canInteract || revealed}
                onClick={() => onSelect?.(option.id)}
              >
                <span className="bridge-option-key">{index + 1}</span>
                <span className="bridge-option-copy">
                  <b>{option.label}</b>
                  {revealed && <small>{option.analysis}</small>}
                </span>
                {revealed && correct && <span className="bridge-option-mark" aria-label="Respuesta correcta">✓</span>}
                {revealed && selected && !correct && <span className="bridge-option-mark" aria-label="Respuesta elegida incorrecta">×</span>}
              </button>
            )
          })}
        </div>

        {!revealed ? (
          <div className="bridge-action-row">
            <button
              className="bridge-unknown"
              type="button"
              data-selected={response?.selectedId === 'unknown' || undefined}
              aria-pressed={response?.selectedId === 'unknown'}
              disabled={!canInteract}
              onClick={() => onSelect?.('unknown')}
            >
              <span>0</span> No lo sé todavía
            </button>
            <button className="bridge-reveal" type="button" disabled={!canInteract || !response} onClick={onReveal}>
              Revelar análisis · Enter
            </button>
          </div>
        ) : (
          <div className="bridge-analysis">
            <div>
              <span>POR QUÉ</span>
              <p>{question.whyCorrect}</p>
              {selectedOption && !response?.correct && <small>Tu alternativa: {selectedOption.analysis}</small>}
            </div>
            <div>
              <span>TRANSFERENCIA AEC</span>
              <p>{question.aecTransfer}</p>
            </div>
            <div>
              <span>REGLA MENTAL</span>
              <p>{question.memoryRule}</p>
            </div>
          </div>
        )}

        {revealed && (
          <div className="bridge-footer-actions">
            <fieldset className="bridge-confidence">
              <legend>¿Con qué confianza respondiste?</legend>
              {confidenceItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-selected={response?.confidence === item.id || undefined}
                  aria-pressed={response?.confidence === item.id}
                  disabled={!canInteract}
                  onClick={() => onConfidence?.(item.id)}
                >
                  <span>{item.key}</span><b>{item.label}</b><small>{item.hint}</small>
                </button>
              ))}
            </fieldset>
            <div className="bridge-nav-actions">
              <button type="button" onClick={onReset} disabled={!canInteract}>Reintentar</button>
              <button type="button" onClick={onPrevious} disabled={!canInteract || questionIndex === 0}>Anterior</button>
              <button className="bridge-next" type="button" onClick={onNext} disabled={!canInteract || !response?.confidence}>
                {questionIndex === bridge.questions.length - 1 ? 'Continuar la presentación' : 'Siguiente pregunta'}
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="bridge-source">
        <span>{question.source}</span>
        <span>CONCEPTOS {question.conceptRefs.map((item) => String(item).padStart(3, '0')).join(' · ')}</span>
      </footer>
      <p className="bridge-live" role="status" aria-live="polite">{status}</p>
    </section>
  )
}
