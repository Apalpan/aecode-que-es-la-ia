import { useMemo, useState } from 'react'
import { ESSENTIAL_ACTS, ESSENTIAL_SCENES } from './data'
import {
  getEssentialPilotStatus,
  isEssentialJourneyComplete,
  saveEssentialPilot,
} from './session'
import type { EssentialState, PilotAEC } from './types'

const PILOT_FIELDS: readonly { key: keyof PilotAEC; label: string; placeholder: string; minimum?: boolean }[] = [
  { key: 'proceso', label: 'Proceso', placeholder: 'Ej. clasificación y validación de RFIs', minimum: true },
  { key: 'entrada', label: 'Entrada', placeholder: 'Documentos, campos y fuente vigente' },
  { key: 'salida', label: 'Salida', placeholder: 'Resultado concreto que recibe el usuario' },
  { key: 'evidencia', label: 'Evidencia', placeholder: 'Cita, registro o comparación que demuestra calidad', minimum: true },
  { key: 'limiteHumano', label: 'Límite humano', placeholder: 'Qué decisión nunca toma el sistema solo', minimum: true },
  { key: 'responsable', label: 'Responsable', placeholder: 'Owner que valida y responde por el resultado', minimum: true },
  { key: 'metrica', label: 'Métrica', placeholder: 'Tiempo, error, adopción o valor antes/después', minimum: true },
]

export function ResultsView({
  state,
  setState,
  onReviewWeak,
  onMap,
}: {
  state: EssentialState
  setState: (state: EssentialState) => void
  onReviewWeak: (sceneNumber: number) => void
  onMap: () => void
}) {
  const [copyStatus, setCopyStatus] = useState('')
  const pilotStatus = getEssentialPilotStatus(state.pilot)
  const journeyComplete = isEssentialJourneyComplete(state)
  const revealedCount = ESSENTIAL_SCENES.filter((scene) => state.scenes[scene.id]?.revealed).length
  const checkpointCount = ESSENTIAL_SCENES.filter(
    (scene) => scene.checkpoint && state.scenes[scene.id]?.checkpointComplete,
  ).length
  const pilotStatusCopy = {
    empty: ['Piloto vacío', 'Define los cinco campos mínimos para convertir el aprendizaje en una prueba.'],
    'in-progress': ['Piloto en construcción', 'Completa proceso, evidencia, límite humano, responsable y métrica.'],
    ready: ['Piloto listo para revisar', 'La ficha mínima está completa; todavía requiere validación humana.'],
  }[pilotStatus]
  const diagnostics = useMemo(() => ESSENTIAL_ACTS.map((act) => {
    const scenes = ESSENTIAL_SCENES.filter((scene) => scene.act === act.number)
    const answered = scenes.filter((scene) => state.scenes[scene.id]?.revealed)
    const correct = answered.filter((scene) => state.scenes[scene.id]?.selectedId === scene.card.correctId).length
    const confident = answered.filter((scene) => state.scenes[scene.id]?.confidence === 'sure').length
    return { act, answered: answered.length, correct, confident }
  }), [state.scenes])

  const weak = useMemo(() => ESSENTIAL_SCENES.filter((scene) => {
    const progress = state.scenes[scene.id]
    return progress?.revealed && (progress.selectedId !== scene.card.correctId || progress.confidence !== 'sure')
  }), [state.scenes])
  const reflections = useMemo(() => ESSENTIAL_SCENES.flatMap((scene) => {
    const reflection = state.scenes[scene.id]?.reflection?.trim()
    return reflection ? [{ scene, reflection }] : []
  }), [state.scenes])

  const sources = useMemo(() => [...new Set(ESSENTIAL_SCENES.map((scene) => scene.card.source))], [])
  const updatePilot = (key: keyof PilotAEC, value: string) => {
    const next = saveEssentialPilot(state, { ...state.pilot, [key]: value })
    setState(next)
  }

  const evidenceText = [
    'AECODE · Evidencia IA Esenciales 20',
    ...diagnostics.map(({ act, answered, correct }) => `Acto ${act.number} · ${act.shortTitle}: ${answered ? `${correct}/${answered} aciertos` : 'No evaluado'}`),
    '',
    'Piloto AEC',
    ...PILOT_FIELDS.map(({ key, label }) => `${label}: ${state.pilot[key] || 'Pendiente'}`),
    '',
    'Evidencias breves',
    ...reflections.map(({ scene, reflection }) => `${String(scene.number).padStart(2, '0')} ${scene.card.concept}: ${reflection}`),
    '',
    `Fuentes: ${sources.join(' · ')}`,
  ].join('\n')

  const copyEvidence = async () => {
    try {
      await navigator.clipboard.writeText(evidenceText)
      setCopyStatus('Evidencia copiada.')
    } catch {
      setCopyStatus('No se pudo copiar. Selecciona los campos manualmente.')
    }
  }

  return (
    <main className="e20-results" id="essential20-main">
      <header className="e20-results-hero">
        <div>
          <span>Diagnóstico y evidencia</span>
          <h1>{journeyComplete ? 'Recorrido y piloto listos para revisión.' : 'Tu criterio está en construcción.'}</h1>
          <p>Un resultado no evaluado no equivale a cero. Responde primero y vuelve aquí para comparar aciertos, confianza y evidencia.</p>
        </div>
        <div className="e20-results-actions">
          <button className="e20-secondary-button" type="button" onClick={onMap}>Volver al mapa</button>
          <button className="e20-primary-button" type="button" onClick={copyEvidence}>Copiar evidencia</button>
        </div>
      </header>

      <section className="e20-journey-status" data-status={journeyComplete ? 'complete' : 'active'} aria-labelledby="e20-journey-title">
        <div>
          <span>{journeyComplete ? 'Recorrido completo' : 'Condiciones de cierre'}</span>
          <h2 id="e20-journey-title">{pilotStatusCopy[0]}</h2>
          <p>{pilotStatusCopy[1]}</p>
        </div>
        <ol>
          <li data-complete={revealedCount === 20 || undefined}><span>01</span><strong>{revealedCount}/20</strong><small>conceptos revelados</small></li>
          <li data-complete={checkpointCount === 4 || undefined}><span>02</span><strong>{checkpointCount}/4</strong><small>checkpoints individuales</small></li>
          <li data-complete={pilotStatus === 'ready' || undefined}><span>03</span><strong>{pilotStatus === 'ready' ? 'Mínimo listo' : 'Pendiente'}</strong><small>piloto autodeclarado</small></li>
        </ol>
      </section>

      <section className="e20-diagnostics" aria-labelledby="e20-diagnostic-title">
        <div className="e20-section-heading">
          <span>Por acto</span>
          <h2 id="e20-diagnostic-title">Comprensión observable</h2>
        </div>
        <div className="e20-diagnostic-grid">
          {diagnostics.map(({ act, answered, correct, confident }) => (
            <article key={act.id}>
              <span>Acto {act.number}</span>
              <h3>{act.shortTitle}</h3>
              {answered ? (
                <>
                  <strong>{correct}/{answered} <small>aciertos</small></strong>
                  <p>{confident}/{answered} con confianza clara</p>
                </>
              ) : (
                <strong className="is-unassessed">No evaluado</strong>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="e20-results-workbench">
        <form className="e20-pilot-card" onSubmit={(event) => event.preventDefault()} aria-labelledby="e20-pilot-title">
          <div className="e20-section-heading">
            <span>Activo final editable</span>
            <h2 id="e20-pilot-title">Ficha de piloto AEC</h2>
            <p>Define lo mínimo para validar valor sin convertir una demo en producción.</p>
          </div>
          <div className="e20-pilot-fields">
            {PILOT_FIELDS.map((field) => (
              <label key={field.key}>
                <span>{field.label}{field.minimum && <small> mínimo</small>}</span>
                <textarea
                  rows={2}
                  value={state.pilot[field.key]}
                  placeholder={field.placeholder}
                  onChange={(event) => updatePilot(field.key, event.target.value)}
                />
              </label>
            ))}
          </div>
        </form>

        <aside className="e20-evidence-panel">
          <section>
            <span>Rúbrica del piloto</span>
            <h2>Tres condiciones para avanzar</h2>
            <ol>
              <li><strong>Problema / objetivo</strong><p>El proceso y la salida están delimitados.</p></li>
              <li><strong>Evidencia / control</strong><p>La calidad se puede rastrear y existe límite humano.</p></li>
              <li><strong>Owner / métrica</strong><p>Alguien responde y compara el antes/después.</p></li>
            </ol>
          </section>
          <section>
            <span>Evidencias breves</span>
            <h2>{reflections.length}/20 conceptos explicados</h2>
            {reflections.length ? (
              <ul>{reflections.slice(0, 6).map(({ scene, reflection }) => (
                <li key={scene.id}><strong>{scene.card.concept}</strong>: {reflection}</li>
              ))}</ul>
            ) : <p>No evaluado. Explica al menos un concepto en tus propias palabras.</p>}
          </section>
          <section>
            <span>Fuentes canónicas</span>
            <ul>{sources.map((source) => <li key={source}>{source}</li>)}</ul>
          </section>
          <section>
            <span>Conceptos débiles</span>
            {weak.length ? (
              <>
                <ul>{weak.slice(0, 6).map((scene) => <li key={scene.id}>{scene.card.concept}</li>)}</ul>
                <button className="e20-text-button" type="button" onClick={() => onReviewWeak(weak[0].number)}>Repasar débil</button>
              </>
            ) : <p>{ESSENTIAL_SCENES.some((scene) => state.scenes[scene.id]?.revealed) ? 'Sin debilidades registradas.' : 'No evaluado'}</p>}
          </section>
        </aside>
      </section>
      <p className="e20-copy-status" role="status" aria-live="polite">{copyStatus}</p>
    </main>
  )
}
