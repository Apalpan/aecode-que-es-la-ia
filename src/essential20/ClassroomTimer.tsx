import { useEffect, useState } from 'react'

export function ClassroomTimer() {
  const [seconds, setSeconds] = useState(30)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running || seconds <= 0) return
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setRunning(false)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running, seconds])

  const reset = () => {
    setRunning(false)
    setSeconds(30)
  }

  return (
    <div className="e20-timer" role="timer" aria-label={`${seconds} segundos restantes`}>
      <div>
        <span>Debate</span>
        <strong>{String(seconds).padStart(2, '0')}<small>s</small></strong>
      </div>
      <div>
        <button type="button" onClick={() => setRunning((current) => !current)} aria-label={running ? 'Pausar temporizador' : 'Iniciar temporizador'}>
          {running ? 'Pausar' : seconds === 30 ? 'Iniciar' : 'Continuar'}
        </button>
        <button type="button" onClick={reset} aria-label="Reiniciar temporizador a 30 segundos">Reiniciar</button>
      </div>
    </div>
  )
}
