import type { ReactNode } from 'react'
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion'
import { z } from 'zod'
import { MasterclassScene } from '../../masterclass/MasterclassScene'
import { BridgeScene } from '../../masterclass/bridges/BridgeScene'
import { BRIDGE_VIDEO_DURATION, MASTERCLASS_BRIDGES } from '../../masterclass/bridges/data'
import type { BridgeResponse } from '../../masterclass/bridges/types'
import { MASTERCLASS_BLOCKS, MASTERCLASS_DURATION, MASTERCLASS_SCENES, MASTERCLASS_SLIDES } from '../../masterclass/data'

export const masterclassPresentationSchema = z.object({
  showLayerRail: z.boolean(),
  showSource: z.boolean(),
  motionScale: z.number().min(0.5).max(1.5),
})

export type MasterclassPresentationProps = z.infer<typeof masterclassPresentationSchema>

const defaultPresentationProps: MasterclassPresentationProps = {
  showLayerRail: true,
  showSource: true,
  motionScale: 1,
}

function VideoScene({
  index,
  settings = defaultPresentationProps,
  studioInteractive = false,
}: {
  index: number
  settings?: MasterclassPresentationProps
  studioInteractive?: boolean
}) {
  const frame = useCurrentFrame()
  const slide = MASTERCLASS_SLIDES[index]
  const progress = Math.max(0, Math.min(1, frame / Math.max(1, slide.duration - 1)))
  return <MasterclassScene
    slide={slide}
    progress={progress}
    index={index}
    total={MASTERCLASS_SLIDES.length}
    logoSrc={staticFile('aecode/logo-light.png')}
    studioInteractive={studioInteractive}
    showLayerRail={settings.showLayerRail}
    showSource={settings.showSource}
    motionScale={settings.motionScale}
  />
}

function MasterclassTimeline({
  settings,
  studioInteractive,
}: {
  settings: MasterclassPresentationProps
  studioInteractive: boolean
}) {
  return <AbsoluteFill style={{ backgroundColor: '#F7F7FA' }}>
    {MASTERCLASS_SCENES.map(({ slide, start }, index) => <Sequence key={slide.id} name={`${String(index + 1).padStart(2, '0')} · ${slide.title}`} from={start} durationInFrames={slide.duration}>
      <VideoScene index={index} settings={settings} studioInteractive={studioInteractive} />
    </Sequence>)}
  </AbsoluteFill>
}

function BridgeVideoScene({
  bridgeIndex,
  studioInteractive = false,
}: {
  bridgeIndex: number
  studioInteractive?: boolean
}) {
  const frame = useCurrentFrame()
  const bridge = MASTERCLASS_BRIDGES[bridgeIndex]
  const perQuestion = BRIDGE_VIDEO_DURATION / bridge.questions.length
  const questionIndex = Math.min(bridge.questions.length - 1, Math.floor(frame / perQuestion))
  const localFrame = frame - questionIndex * perQuestion
  const question = bridge.questions[questionIndex]
  const selected = localFrame >= perQuestion * .32
  const revealed = localFrame >= perQuestion * .58
  const confident = localFrame >= perQuestion * .82
  const response: BridgeResponse | undefined = selected ? {
    selectedId: question.correctId,
    revealed,
    correct: true,
    confidence: confident ? 'sure' : undefined,
    answeredAt: 'render',
    revealedAt: revealed ? 'render' : undefined,
  } : undefined
  return (
    <BridgeScene
      bridge={bridge}
      questionIndex={questionIndex}
      response={response}
      progress={Math.min(1, localFrame / Math.max(1, perQuestion - 1))}
      logoSrc={staticFile('aecode/logo-light.png')}
      score={100}
      completed={bridgeIndex * 4 + questionIndex + (confident ? 1 : 0)}
      studioInteractive={studioInteractive}
    />
  )
}

export const MASTERCLASS_WITH_BRIDGES_DURATION = MASTERCLASS_DURATION
  + MASTERCLASS_BRIDGES.length * BRIDGE_VIDEO_DURATION

export const MASTERCLASS_BRIDGES_DURATION = MASTERCLASS_BRIDGES.length * BRIDGE_VIDEO_DURATION

export function AecodeIAMasterclassWithBridges() {
  let start = 0
  const scenes: ReactNode[] = []
  MASTERCLASS_SLIDES.forEach((slide, slideIndex) => {
    const from = start
    start += slide.duration
    scenes.push(
      <Sequence key={`slide-${slide.id}`} name={`${String(slideIndex + 1).padStart(3, '0')} · ${slide.title}`} from={from} durationInFrames={slide.duration}>
        <VideoScene index={slideIndex} />
      </Sequence>,
    )
    const bridgeIndex = slide.conceptNumber
      ? MASTERCLASS_BRIDGES.findIndex((item) => item.afterConcept === slide.conceptNumber)
      : -1
    if (bridgeIndex >= 0) {
      const bridge = MASTERCLASS_BRIDGES[bridgeIndex]
      const bridgeFrom = start
      start += BRIDGE_VIDEO_DURATION
      scenes.push(
        <Sequence key={`bridge-${bridge.id}`} name={`Puente ${String(bridge.number).padStart(2, '0')} · ${bridge.title}`} from={bridgeFrom} durationInFrames={BRIDGE_VIDEO_DURATION}>
          <BridgeVideoScene bridgeIndex={bridgeIndex} />
        </Sequence>,
      )
    }
  })
  return <AbsoluteFill style={{ backgroundColor: '#F7F7FA' }}>{scenes}</AbsoluteFill>
}

export function AecodeIABridgeCollection({ studioInteractive = false }: { studioInteractive?: boolean }) {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F7F7FA' }}>
      {MASTERCLASS_BRIDGES.map((bridge, bridgeIndex) => (
        <Sequence
          key={bridge.id}
          name={`Puente ${String(bridge.number).padStart(2, '0')} · ${bridge.title}`}
          from={bridgeIndex * BRIDGE_VIDEO_DURATION}
          durationInFrames={BRIDGE_VIDEO_DURATION}
        >
          <BridgeVideoScene bridgeIndex={bridgeIndex} studioInteractive={studioInteractive} />
        </Sequence>
      ))}
    </AbsoluteFill>
  )
}

export function AecodeIAMasterclass(settings: MasterclassPresentationProps) {
  return <MasterclassTimeline settings={settings} studioInteractive={false} />
}

export function AecodeIAEditableMasterclass(settings: MasterclassPresentationProps) {
  return <MasterclassTimeline settings={settings} studioInteractive />
}

export function MasterclassClip({ slideId }: { slideId: string }) {
  const index = Math.max(0, MASTERCLASS_SLIDES.findIndex((slide) => slide.id === slideId))
  return <AbsoluteFill style={{ backgroundColor: '#F7F7FA' }}><VideoScene index={index} /></AbsoluteFill>
}

export function MasterclassBlock({ blockId }: { blockId: string }) {
  const block = MASTERCLASS_BLOCKS.find((item) => item.id === blockId) ?? MASTERCLASS_BLOCKS[0]
  const slides = MASTERCLASS_SLIDES.slice(block.startIndex, block.endIndex + 1)
  let start = 0
  return <AbsoluteFill style={{ backgroundColor: '#F7F7FA' }}>
    {slides.map((slide, localIndex) => {
      const from = start
      start += slide.duration
      const index = block.startIndex + localIndex
      return <Sequence key={slide.id} name={`${String(index + 1).padStart(3, '0')} · ${slide.title}`} from={from} durationInFrames={slide.duration}>
        <VideoScene index={index} />
      </Sequence>
    })}
  </AbsoluteFill>
}
