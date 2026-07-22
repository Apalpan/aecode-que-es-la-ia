import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { MASTERCLASS_SLIDES } from '../src/masterclass/data.ts'

const root = resolve(import.meta.dirname, '..')
const docs = resolve(root, 'docs')
const notesDir = resolve(root, 'notes')
mkdirSync(docs, { recursive: true })
mkdirSync(notesDir, { recursive: true })

const groups = []
for (const [index, slide] of MASTERCLASS_SLIDES.entries()) {
  let group = groups.at(-1)
  if (!group || group.name !== slide.module) {
    group = { name: slide.module, slides: [] }
    groups.push(group)
  }
  group.slides.push({ ...slide, index: index + 1 })
}

const outline = [
  '# Outline · De patrones a sistemas que actúan',
  '',
  `**${MASTERCLASS_SLIDES.length} slides · ${groups.length} bloques narrativos**`,
  '',
  ...groups.flatMap((group) => [
    `## ${group.name}`,
    '',
    ...group.slides.map((slide) => `${String(slide.index).padStart(2, '0')}. **${slide.title}** — ${slide.eyebrow}`),
    '',
  ]),
].join('\n')

const notes = [
  '# Notas del presentador',
  '',
  'Estas notas son las mismas que abre la presentación web con la tecla `N`.',
  '',
  ...groups.flatMap((group) => [
    `## ${group.name}`,
    '',
    ...group.slides.flatMap((slide) => [
      `### ${String(slide.index).padStart(2, '0')} · ${slide.title}`,
      '',
      slide.note,
      '',
    ]),
  ]),
].join('\n')

writeFileSync(resolve(docs, 'OUTLINE.md'), `${outline.trimEnd()}\n`, 'utf8')
writeFileSync(resolve(docs, 'SPEAKER_NOTES.md'), `${notes.trimEnd()}\n`, 'utf8')

for (const [index, slide] of MASTERCLASS_SLIDES.entries()) {
  const number = String(index + 1).padStart(3, '0')
  const source = slide.source ? `\n\nFuente visible: ${slide.source}${slide.sourceUrl ? `\n${slide.sourceUrl}` : ''}` : ''
  const content = `# Slide ${number} · ${slide.title}\n\n${slide.note}${source}\n`
  writeFileSync(resolve(notesDir, `slide-${number}.md`), content, 'utf8')
}
