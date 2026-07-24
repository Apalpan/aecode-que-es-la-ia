import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion'
import { z } from 'zod'
import { MasterclassScene } from '../../masterclass/MasterclassScene'
import { MASTERCLASS_BLOCKS, MASTERCLASS_SCENES, MASTERCLASS_SLIDES } from '../../masterclass/data'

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

function VideoScene({ index, settings = defaultPresentationProps }: { index: number; settings?: MasterclassPresentationProps }) {
  const frame = useCurrentFrame()
  const slide = MASTERCLASS_SLIDES[index]
  const progress = Math.max(0, Math.min(1, frame / Math.max(1, slide.duration - 1)))
  return <MasterclassScene
    slide={slide}
    progress={progress}
    index={index}
    total={MASTERCLASS_SLIDES.length}
    logoSrc={staticFile('aecode/logo-light.png')}
    studioInteractive
    showLayerRail={settings.showLayerRail}
    showSource={settings.showSource}
    motionScale={settings.motionScale}
  />
}

export function AecodeIAMasterclass(settings: MasterclassPresentationProps) {
  return <AbsoluteFill style={{ backgroundColor: '#F7F7FA' }}>
    {MASTERCLASS_SCENES.map(({ slide, start }, index) => <Sequence key={slide.id} name={`${String(index + 1).padStart(2, '0')} · ${slide.title}`} from={start} durationInFrames={slide.duration}>
      <VideoScene index={index} settings={settings} />
    </Sequence>)}
  </AbsoluteFill>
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
