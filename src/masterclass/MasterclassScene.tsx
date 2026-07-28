/* The shared web/video renderer receives a preloaded local logo URL. */
/* eslint-disable @remotion/warn-native-media-tag */
import type { CSSProperties, ReactNode } from 'react'
import { Interactive, useRemotionEnvironment } from 'remotion'
import { KNOWLEDGE_LAYERS, type Accent, type KnowledgeLayer, type MasterclassSlide, type VisualKind } from './data'

const C = {
  bg: '#FBFAFE', paper: '#FFFFFF', ink: '#0E101D', muted: '#4E5169', faint: '#757993',
  line: '#E9E9EC', violet: '#7837DD', blue: '#3659C9', green: '#3D813F', amber: '#E4A025', red: '#E0575B',
  lavender: '#F6F1FF', sky: '#EBF2FF', mint: '#F2F8E7', sand: '#FFF8E8', rose: '#FEF1F1',
}

const tone: Record<Accent, { main: string; soft: string }> = {
  violet: { main: C.violet, soft: C.lavender }, blue: { main: C.blue, soft: C.sky },
  green: { main: C.green, soft: C.mint }, amber: { main: C.violet, soft: C.lavender }, red: { main: C.red, soft: C.rose },
}

type PresentationMode = 'theory' | 'bridge' | 'technical'

const technicalVisuals = new Set<VisualKind>([
  'tokens', 'perceptron', 'network', 'backprop', 'embeddings', 'latent',
  'attention', 'transformer', 'diffusion', 'pipeline', 'api', 'rag', 'vectors',
  'rag-tune', 'mcp', 'system-map', 'aec-rag', 'vision', 'matrix', 'layers',
  'loss', 'threshold', 'routing', 'document',
])

const bridgeVisuals = new Set<VisualKind>([
  'market', 'chess', 'quote', 'journey', 'alignment', 'hallucination',
  'multimodal', 'evals', 'prompt', 'shots', 'context', 'guardrails', 'agent',
  'react', 'hitl', 'multiagent', 'maturity', 'aec-cycle', 'roi',
  'tool-landscape', 'vibe', 'diploma-loop', 'passport', 'takeaways',
])

const presentationModeFor = (visual: VisualKind): PresentationMode => {
  if (technicalVisuals.has(visual)) return 'technical'
  if (bridgeVisuals.has(visual)) return 'bridge'
  return 'theory'
}

const presentationModes: Record<PresentationMode, {
  label: string
  intent: string
  accent: string
  surface: string
  border: string
  fontFamily: string
}> = {
  theory: {
    label: 'Teoría',
    intent: 'comprender',
    accent: C.violet,
    surface: 'rgba(255,255,255,.88)',
    border: C.line,
    fontFamily: 'Inter, Arial, sans-serif',
  },
  bridge: {
    label: 'Puente',
    intent: 'participar',
    accent: C.blue,
    surface: `linear-gradient(135deg, rgba(255,255,255,.94), ${C.lavender})`,
    border: `${C.violet}2E`,
    fontFamily: 'Inter, Arial, sans-serif',
  },
  technical: {
    label: 'Diagrama técnico',
    intent: 'operar',
    accent: C.violet,
    surface: C.lavender,
    border: `${C.violet}38`,
    fontFamily: '"JetBrains Mono", "SFMono-Regular", Consolas, monospace',
  },
}

const clamp = (n: number) => Math.max(0, Math.min(1, n))
const phase = (p: number, start = 0, end = 1) => clamp((p - start) / Math.max(0.001, end - start))
const ease = (n: number) => 1 - Math.pow(1 - clamp(n), 3)
const enter = (p: number, delay = 0): CSSProperties => {
  const v = ease(phase(p, delay, Math.min(1, delay + 0.24)))
  return { opacity: v, translate: `0 ${(1 - v) * 18}px` }
}

const lineDraw = (p: number, delay = 0): CSSProperties => {
  const v = ease(phase(p, delay, Math.min(1, delay + 0.32)))
  return { strokeDasharray: 1200, strokeDashoffset: 1200 * (1 - v), opacity: v }
}

function Node({ children, x, y, p, delay = 0, accent = 'violet', strong = false, width = 220 }: {
  children: ReactNode; x: number; y: number; p: number; delay?: number; accent?: Accent; strong?: boolean; width?: number
}) {
  const t = tone[accent]
  return <div style={{ position: 'absolute', left: x, top: y, width, minHeight: 72, padding: '15px 18px', borderRadius: 18,
    display: 'grid', placeItems: 'center', textAlign: 'center', color: strong ? '#fff' : C.ink,
    background: strong ? t.main : 'rgba(255,255,255,.94)', border: `1px solid ${strong ? t.main : C.line}`,
    boxShadow: strong ? `0 16px 34px ${t.main}25` : '0 12px 28px rgba(30,20,60,.055)', fontSize: 21, fontWeight: 650,
    ...enter(p, delay) }}>{children}</div>
}

function Flow({ items, p, accent = 'violet', compact = false }: { items: string[]; p: number; accent?: Accent; compact?: boolean }) {
  const t = tone[accent]
  return <div style={{ position: 'relative', height: compact ? 330 : 430, width: 1260, margin: '0 auto' }}>
    <svg viewBox="0 0 1260 430" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
      <path d="M95 216 C280 85 430 345 630 214 C830 84 975 345 1165 214" fill="none" stroke={t.main} strokeWidth="4" strokeLinecap="round" style={lineDraw(p, .05)} />
      <path d="M95 216 C280 85 430 345 630 214 C830 84 975 345 1165 214" fill="none" stroke={t.main} strokeWidth="18" opacity=".06" />
    </svg>
    {items.map((item, i) => {
      const x = 10 + (i * 1060) / Math.max(1, items.length - 1)
      const y = i % 2 ? 256 : 116
      return <Node key={item} x={x} y={y} p={p} delay={.08 + i * .08} accent={accent} strong={i === items.length - 1} width={190}>{item}</Node>
    })}
  </div>
}

function Divider({ slide, p }: { slide: MasterclassSlide; p: number }) {
  return <div style={{ position: 'absolute', inset: 0, padding: '92px 104px 84px', display: 'grid', gridTemplateRows: 'auto 1fr auto' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, ...enter(p, .02) }}>
      <span style={{ color: C.blue, fontFamily: 'Inter, Arial, sans-serif', fontSize: 16, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase' }}>{slide.eyebrow}</span>
      <i style={{ flex: 1, height: 1, background: C.line }} />
      <span style={{ color: C.faint, fontFamily: 'Inter, Arial, sans-serif', fontSize: 15, fontWeight: 600, letterSpacing: '.12em' }}>AECODE · IA</span>
    </div>
    <div style={{ alignSelf: 'center', maxWidth: 1510, ...enter(p, .08) }}>
      <span style={{ display: 'block', color: C.violet, fontSize: 22, fontWeight: 650, letterSpacing: '.11em', textTransform: 'uppercase' }}>Ruta de aprendizaje</span>
      <h1 style={{ margin: '30px 0 0', color: C.ink, fontSize: 100, lineHeight: .98, letterSpacing: '-.058em', fontWeight: 480, textWrap: 'balance' }}>{slide.title}</h1>
      {slide.lead && <p style={{ maxWidth: 1120, margin: '38px 0 0', color: C.muted, fontSize: 29, lineHeight: 1.45, fontWeight: 450 }}>{slide.lead}</p>}
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '170px 1fr 260px', gap: 24, alignItems: 'center', ...enter(p, .28) }}>
      <strong style={{ color: C.violet, fontSize: 64, fontWeight: 480, letterSpacing: '-.05em' }}>{String(slide.blockNumber ?? '').padStart(2, '0')}</strong>
      <span style={{ height: 2, background: `linear-gradient(90deg, ${C.violet}, ${C.blue}, transparent)`, transformOrigin: 'left', transform: `scaleX(${phase(p,.3,.8)})` }} />
      <span style={{ color: C.muted, fontSize: 18, fontWeight: 600, textAlign: 'right' }}>10 conceptos · una decisión observable</span>
    </div>
  </div>
}

function Market({ items, p }: { items: string[]; p: number }) {
  const fallback = ['88% · organizaciones usan IA', '39% · habilidades cambiarán', '2,5× · ROI en Perú']
  const stats = (items.length ? items : fallback).slice(0, 3).map((item, i) => {
    const [value, ...label] = item.split(' · ')
    return [value, label.join(' · '), [C.violet, C.blue, C.ink][i]]
  })
  return <div style={{ position: 'relative', height: 470 }}>
    <svg viewBox="0 0 1280 470" style={{ position: 'absolute', inset: 0 }}>
      <path d="M80 380 C290 348 310 250 510 270 C720 291 790 128 1200 78" fill="none" stroke={C.line} strokeWidth="2" />
      <path d="M80 380 C290 348 310 250 510 270 C720 291 790 128 1200 78" fill="none" stroke={C.violet} strokeWidth="5" strokeLinecap="round" style={lineDraw(p,.02)} />
    </svg>
    {stats.map((stat, i) => <div key={stat[0]} style={{ position: 'absolute', left: [74, 480, 910][i], top: [265, 145, 35][i], ...enter(p,.12+i*.14) }}>
      <strong style={{ display: 'block', color: stat[2], fontSize: 92, lineHeight: 1, letterSpacing: '-.06em' }}>{stat[0]}</strong>
      <span style={{ display: 'block', width: 230, marginTop: 8, color: C.muted, fontSize: 22, lineHeight: 1.25, fontWeight: 680 }}>{stat[1]}</span>
    </div>)}
  </div>
}

function Timeline({ items, p }: { items: string[]; p: number }) {
  return <div style={{ position: 'relative', height: 450, width: 1320, margin: '0 auto' }}>
    <svg viewBox="0 0 1320 450" style={{ position: 'absolute', inset: 0 }}>
      <path d="M70 350 C250 340 255 270 430 268 C635 265 605 166 805 170 C1010 174 1045 65 1250 70" fill="none" stroke={C.violet} strokeWidth="5" strokeLinecap="round" style={lineDraw(p,.05)} />
    </svg>
    {items.map((item, i) => {
      const x = 42 + i * (1180 / Math.max(1, items.length - 1)), y = 312 - i * (240 / Math.max(1, items.length - 1))
      const [year, label] = item.split(' · ')
      return <div key={item} style={{ position:'absolute', left:x, top:y, ...enter(p,.1+i*.08) }}>
        <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'block', background: i === items.length - 1 ? C.blue : C.violet, boxShadow: `0 0 0 10px ${i === items.length - 1 ? C.sky : C.lavender}` }} />
        <strong style={{ display:'block', marginTop:18, color:i === items.length - 1 ? C.blue : C.ink, fontSize:25 }}>{year}</strong>
        <span style={{ display:'block', marginTop:3, color:C.muted, fontSize:18, width:150 }}>{label}</span>
      </div>
    })}
  </div>
}

function Chess({ p }: { p: number }) {
  const stones = [[1,2,0],[2,1,1],[2,2,0],[3,2,1],[3,3,0],[4,2,1],[4,3,0],[5,3,1],[5,4,0],[6,4,1],[6,5,0],[7,4,1]]
  return <div style={{ display:'grid', gridTemplateColumns:'610px 1fr', gap:70, alignItems:'center', height:470 }}>
    <div style={{ position:'relative', width:500, height:500, background:'#EAD2A3', borderRadius:30, boxShadow:'0 34px 74px rgba(70,54,30,.14)', overflow:'hidden', ...enter(p,.02) }}>
      <svg viewBox="0 0 500 500" style={{ position:'absolute', inset:0 }}>
        {Array.from({length:9},(_,i)=><line key={`v${i}`} x1={50+i*50} y1="50" x2={50+i*50} y2="450" stroke="#8C6C3D" strokeWidth="2" opacity=".6"/>)}
        {Array.from({length:9},(_,i)=><line key={`h${i}`} x1="50" y1={50+i*50} x2="450" y2={50+i*50} stroke="#8C6C3D" strokeWidth="2" opacity=".6"/>)}
      </svg>
      {stones.map(([x,y,w],i)=><span key={i} style={{ position:'absolute', left:38+x*50, top:38+y*50, width:25,height:25,borderRadius:'50%', background:w?'#F8F7F4':'#252733', boxShadow:w?'inset 0 -3px 7px rgba(0,0,0,.14)':'inset 0 3px 6px rgba(255,255,255,.18)', ...enter(p,.08+i*.03) }} />)}
      <span style={{ position:'absolute', left:38+6*50, top:38+5*50, width:25,height:25,borderRadius:'50%', background:C.green, boxShadow:`0 0 0 ${10*phase(p,.45,.72)}px rgba(23,169,107,.18)`, ...enter(p,.45) }} />
    </div>
    <div style={{ ...enter(p,.3) }}>
      <span style={{ color:C.violet,fontSize:24,fontWeight:850,letterSpacing:'.14em' }}>JUGADA 37</span>
      <strong style={{ display:'block',marginTop:18,color:C.ink,fontSize:57,lineHeight:1.04,letterSpacing:'-.045em' }}>Probabilidad humana:<br/>casi imposible.</strong>
      <p style={{ marginTop:24,color:C.muted,fontSize:25,lineHeight:1.4,maxWidth:560 }}>La máquina no recordó una partida. Evaluó un espacio de posibilidades distinto.</p>
    </div>
  </div>
}

function Tokens({ items, p }: { items: string[]; p: number }) {
  const ids = [1182, 4721, 838, 319, 9204]
  const stage = phase(p,.05,.95)
  return <div style={{ position:'relative',height:480 }}>
    <div style={{ position:'absolute',left:50,top:38,color:C.ink,fontSize:46,fontWeight:730,letterSpacing:'-.035em',...enter(p,.02) }}>La obra avanza con evidencia</div>
    <div style={{ position:'absolute',left:48,top:150,display:'flex',gap:14 }}>
      {items.map((item,i)=><div key={item} style={{ width:200,padding:'18px 14px',borderRadius:18,background:C.lavender,border:`1px solid ${C.violet}28`,textAlign:'center',...enter(p,.16+i*.06) }}>
        <span style={{color:C.ink,fontSize:26,fontWeight:760}}>{item}</span>
        <span style={{display:'block',marginTop:13,color:C.violet,fontSize:18,fontWeight:850,opacity:phase(p,.48+i*.03,.72)}}>ID {ids[i]}</span>
      </div>)}
    </div>
    <svg viewBox="0 0 1320 170" style={{position:'absolute',left:0,top:305,width:1320,height:170}}>
      <path d="M70 75 H1100" stroke={C.line} strokeWidth="3"/>
      <path d="M1100 75 L1068 53 M1100 75 L1068 97" stroke={C.violet} strokeWidth="4" strokeLinecap="round" style={lineDraw(stage,.18)}/>
      {ids.map((id,i)=><g key={id} opacity={phase(p,.55+i*.035,.78)}><rect x={65+i*205} y="45" width="88" height="58" rx="16" fill={C.paper} stroke={C.line}/><text x={109+i*205} y="81" textAnchor="middle" fontSize="19" fontWeight="800" fill={C.blue}>{id}</text></g>)}
      <circle cx="1190" cy="75" r={58*phase(p,.68,.92)} fill={C.violet}/><text x="1190" y="83" textAnchor="middle" fontSize="24" fontWeight="900" fill="white" opacity={phase(p,.74,.92)}>MODELO</text>
    </svg>
  </div>
}

function Branches({ items, p }: { items: string[]; p: number }) {
  const ys=[30,180,330]
  return <div style={{position:'relative',height:455,width:1240,margin:'0 auto'}}>
    <Node x={0} y={175} p={p} delay={.02} strong width={190}>DATOS</Node>
    <svg viewBox="0 0 1240 455" style={{position:'absolute',inset:0}}>
      {ys.map((y,i)=><path key={y} d={`M190 212 C390 212 430 ${y+42} 650 ${y+42} H1050`} fill="none" stroke={[C.violet,C.blue,C.ink][i]} strokeWidth="4" strokeLinecap="round" style={lineDraw(p,.1+i*.08)}/>) }
    </svg>
    {items.map((item,i)=><Node key={item} x={760} y={ys[i]} p={p} delay={.25+i*.12} accent={(['violet','blue','violet'] as Accent[])[i]} width={360}>{item}</Node>)}
  </div>
}

function Regression({ p, overfit = false }: { p: number; overfit?: boolean }) {
  const pts=[[90,360],[160,330],[230,350],[300,286],[365,306],[435,240],[510,256],[580,195],[650,206],[720,148],[790,164],[865,94],[930,112],[1000,72]]
  return <svg viewBox="0 0 1180 470" style={{width:1180,height:470,margin:'0 auto'}}>
    <path d="M70 30 V410 H1110" fill="none" stroke={C.line} strokeWidth="3"/>
    {pts.map(([x,y],i)=><g key={i} opacity={phase(p,.03+i*.018,.34+i*.018)}><circle cx={x} cy={y} r="9" fill={i===pts.length-1?C.green:C.blue}/>{!overfit&&<line x1={x} y1={y} x2={x} y2={410-x*.32} stroke={C.violet} strokeWidth="2" opacity={phase(p,.36,.67)*.28}/>}</g>)}
    {!overfit && (
      <path d="M75 400 L1055 55" fill="none" stroke={C.violet} strokeWidth="6" strokeLinecap="round" style={lineDraw(p,.28)}/>
    )}
    {overfit && <><path d="M75 392 C150 280 205 390 275 300 C345 215 410 352 490 245 C570 126 640 278 715 170 C785 65 850 190 930 95 C990 28 1038 86 1080 45" fill="none" stroke={C.red} strokeWidth="5" style={lineDraw(p,.22)}/><path d="M75 400 L1055 55" fill="none" stroke={C.green} strokeWidth="5" strokeDasharray="12 12" opacity={phase(p,.54,.85)}/></>}
    <text x="1080" y="448" fontSize="20" fill={C.muted} textAnchor="end">entrada</text><text x="24" y="56" fontSize="20" fill={C.muted} transform="rotate(-90 24 56)">salida</text>
  </svg>
}

function DataSplit({ p }: { p:number }) {
  const cells=Array.from({length:20},(_,i)=>i)
  return <div style={{height:440,paddingTop:65}}>
    <div style={{display:'flex',gap:11,justifyContent:'center'}}>{cells.map((i)=><span key={i} style={{width:48,height:82,borderRadius:13,background:i<14?C.violet:i<17?C.blue:C.green,opacity:.16+.84*phase(p,.04+i*.018,.3+i*.018),transform:`translateY(${(1-phase(p,.04+i*.018,.32+i*.018))*-34}px)`}}/>)}</div>
    <div style={{width:1170,margin:'40px auto 0',display:'grid',gridTemplateColumns:'7fr 1.5fr 1.5fr',gap:12}}>
      {[['TRAIN','70%',C.violet],['VALIDATION','15%',C.blue],['TEST · NO TOCAR','15%',C.green]].map((x,i)=><div key={x[0]} style={{padding:'24px 26px',borderTop:`5px solid ${x[2]}`,color:x[2],background:C.paper,borderRadius:'0 0 18px 18px',...enter(p,.42+i*.12)}}><strong style={{fontSize:24}}>{x[0]}</strong><span style={{float:'right',fontSize:30,fontWeight:900}}>{x[1]}</span></div>)}
    </div>
  </div>
}

function Perceptron({ p }: { p:number }) {
  const inputs: Array<[string, string, number]> = [['x₁','avance',160],['x₂','RFIs',300]]
  return <div style={{position:'relative',height:470,width:1260,margin:'0 auto'}}>
    <svg viewBox="0 0 1260 470" style={{position:'absolute',inset:0}}>
      {inputs.map((x,i)=><path key={x[0]} d={`M250 ${x[2]} C420 ${x[2]} 420 230 550 230`} fill="none" stroke={i?C.blue:C.violet} strokeWidth="5" style={lineDraw(p,.08+i*.08)}/>)}
      <path d="M710 230 H955" stroke={C.green} strokeWidth="5" style={lineDraw(p,.48)}/>
    </svg>
    {inputs.map((x,i)=><Node key={x[0]} x={30} y={x[2]-38} p={p} delay={.02+i*.08} accent={i?'blue':'violet'} width={220}><span><b>{x[0]}</b> · {x[1]}</span></Node>)}
    <div style={{position:'absolute',left:545,top:137,width:180,height:180,borderRadius:'50%',display:'grid',placeItems:'center',background:C.ink,color:'#fff',fontSize:32,fontWeight:850,boxShadow:'0 30px 60px rgba(32,34,49,.22)',...enter(p,.32)}}>Σw·x+b</div>
    <div style={{position:'absolute',left:960,top:158,width:230,height:145,borderRadius:28,display:'grid',placeItems:'center',background:C.mint,border:`2px solid ${C.green}`,color:C.green,textAlign:'center',...enter(p,.62)}}><b style={{fontSize:34}}>y = 1</b><span style={{fontSize:20}}>riesgo alto</span></div>
  </div>
}

function Network({ p, reverse = false }: { p:number; reverse?:boolean }) {
  const layers=[4,6,5,3], xs=[120,430,760,1070]
  const points=layers.map((n,li)=>Array.from({length:n},(_,i)=>({x:xs[li],y:75+i*(350/(Math.max(1,n-1)))})))
  const travel=phase(p,.18,.88)
  return <svg viewBox="0 0 1200 500" style={{width:1200,height:500,margin:'0 auto'}}>
    {points.slice(0,-1).flatMap((layer,li)=>layer.flatMap((a,ai)=>points[li+1].map((b,bi)=><line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={reverse?C.red:C.violet} strokeWidth={reverse?1.5:1.35} opacity={reverse?.14:.16}/>)))}
    {points.map((layer,li)=>layer.map((pt,i)=>{const local=reverse?phase(1-travel,(3-li)*.2,(3-li)*.2+.32):phase(travel,li*.22,li*.22+.32);return <g key={`${li}-${i}`} opacity={phase(p,.02+li*.06,.32+li*.06)}><circle cx={pt.x} cy={pt.y} r={16+local*5} fill={local>.1?(reverse?C.red:C.violet):C.paper} stroke={local>.1?(reverse?C.red:C.violet):C.line} strokeWidth="3"/><circle cx={pt.x} cy={pt.y} r={32*local} fill="none" stroke={reverse?C.red:C.blue} opacity={.22*(1-local)} strokeWidth="3"/></g>}))}
    {['INPUT','HIDDEN 01','HIDDEN 02','OUTPUT'].map((x,i)=><text key={x} x={xs[i]} y="485" textAnchor="middle" fontSize="18" fontWeight="800" fill={C.muted}>{x}</text>)}
  </svg>
}

function Embeddings({ p, latent=false }: { p:number; latent?:boolean }) {
  const pts=[['obra',190,280,0],['cronograma',330,220,0],['retraso',440,335,0],['riesgo',520,205,0],['contrato',820,185,1],['adenda',930,275,1],['casco',720,390,2],['seguridad',850,410,2]]
  return <svg viewBox="0 0 1180 470" style={{width:1180,height:470,margin:'0 auto'}}>
    <path d="M80 30 V410 H1110" fill="none" stroke={C.line} strokeWidth="2"/>
    {latent && (
      <path d="M140 330 C280 70 520 390 690 150 C815 5 1000 250 1080 90" fill="none" stroke={C.violet} strokeWidth="70" opacity=".08" style={lineDraw(p,.03)}/>
    )}
    {pts.map(([label,x,y,cluster],i)=>{const colors=[C.violet,C.blue,C.green];return <g key={String(label)} opacity={phase(p,.04+i*.045,.34+i*.045)} transform={`translate(${(1-ease(phase(p,.05+i*.04,.45+i*.04)))*((Number(cluster)-1)*90)} 0)`}><circle cx={Number(x)} cy={Number(y)} r="12" fill={colors[Number(cluster)]}/><circle cx={Number(x)} cy={Number(y)} r="28" fill="none" stroke={colors[Number(cluster)]} opacity=".15"/><text x={Number(x)+20} y={Number(y)+7} fontSize="22" fontWeight="750" fill={C.ink}>{label}</text></g>})}
    {!latent&&<><line x1="440" y1="335" x2="520" y2="205" stroke={C.green} strokeWidth="4" strokeDasharray="9 8" opacity={phase(p,.58,.84)}/><text x="500" y="290" fontSize="18" fontWeight="800" fill={C.green} opacity={phase(p,.68,.9)}>similitud</text></>}
  </svg>
}

function Attention({ items, p }: { items:string[]; p:number }) {
  const xs=items.map((_,i)=>100+i*190)
  const weights=[.94,.88,.12,.56,.81,.72]
  return <div style={{height:480,position:'relative'}}>
    <svg viewBox="0 0 1240 360" style={{position:'absolute',left:35,top:0,width:1240,height:360,overflow:'visible'}}>
      {items.slice(1).map((_,i)=>{const x1=xs[0]+50,x2=xs[i+1]+50,peak=65-Math.abs(i-2)*6;return <path key={i} d={`M${x1} 240 Q${(x1+x2)/2} ${peak} ${x2} 240`} fill="none" stroke={i===0?C.red:C.blue} strokeWidth={2+weights[i+1]*8} opacity={.16+.7*phase(p,.18+i*.055,.58+i*.055)} strokeLinecap="round"/>})}
    </svg>
    <div style={{position:'absolute',left:35,top:230,display:'flex',gap:30}}>{items.map((item,i)=><div key={item} style={{width:160,padding:'20px 10px',borderRadius:18,textAlign:'center',background:i===0?C.rose:C.paper,border:`2px solid ${i===0?C.red:C.line}`,...enter(p,.04+i*.055)}}><strong style={{fontSize:28,color:i===0?C.red:C.ink}}>{item}</strong><span style={{display:'block',height:8,borderRadius:8,margin:'18px auto 0',width:`${30+weights[i]*80}px`,background:i===0?C.red:C.blue,opacity:.72}}/></div>)}</div>
    <p style={{position:'absolute',left:45,top:385,color:C.muted,fontSize:24,fontWeight:700,...enter(p,.66)}}>El token <b style={{color:C.red}}>“No”</b> cambia el sentido de toda la instrucción.</p>
  </div>
}

function Distribution({ items, p }: { items:string[]; p:number }) {
  const fallback=[42,31,17,10]
  return <div style={{width:1100,margin:'30px auto 0',display:'grid',gap:24}}>{items.map((item,i)=>{const parts=item.split(' · ');const value=Number(parts[parts.length-1]?.replace('%','').replace(',','.'))||fallback[i]||10;return <div key={item} style={{display:'grid',gridTemplateColumns:'320px 1fr 80px',gap:22,alignItems:'center',...enter(p,.08+i*.1)}}><span style={{fontSize:25,fontWeight:760,color:C.ink}}>{parts[0]}</span><span style={{height:26,borderRadius:20,background:C.sky,overflow:'hidden'}}><i style={{display:'block',height:'100%',width:`${Math.min(100,value)}%`,borderRadius:20,background:i===0?C.violet:C.blue,transformOrigin:'left',transform:`scaleX(${phase(p,.25+i*.05,.75+i*.05)})`}}/></span><b style={{fontSize:20,color:C.muted}}>{String(value).replace('.',',')}%</b></div>})}</div>
}

function Diffusion({ p }: { p:number }) {
  const stages=[0,.2,.42,.66,.88]
  return <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:35,height:455}}>{stages.map((start,i)=>{const reveal=phase(p,start,Math.min(1,start+.26));const clarity=(i/(stages.length-1))*reveal;return <div key={i} style={{position:'relative',width:210,height:300,borderRadius:28,background:C.paper,border:`1px solid ${C.line}`,overflow:'hidden',...enter(p,start*.45)}}><svg viewBox="0 0 210 300" style={{width:'100%',height:'100%'}}><rect width="210" height="300" fill={i<2?C.lavender:C.sky}/>{Array.from({length:26},(_,j)=><circle key={j} cx={(j*47+23)%205} cy={(j*83+19)%295} r={3+(j%4)} fill={j%2?C.violet:C.blue} opacity={(1-clarity)*.55}/>)}<path d="M34 250 V132 L104 75 L176 132 V250 Z" fill="white" stroke={C.violet} strokeWidth="5" opacity={clarity}/><path d="M72 250 V170 H138 V250 M88 126 H120" fill="none" stroke={C.blue} strokeWidth="6" opacity={clarity}/></svg><span style={{position:'absolute',left:18,bottom:14,color:C.muted,fontSize:17,fontWeight:850}}>t = {stages.length-1-i}</span></div>})}</div>
}

function Rag({ items, p, aec=false }: { items:string[]; p:number; aec?:boolean }) {
  const labels=aec?['RFI','Corpus vigente','Top-k','Borrador citado','Eval','Firma técnica']:items
  const accents: Accent[]=['violet','blue','blue','green','amber','green']
  return <div style={{position:'relative',height:480,width:1390,margin:'0 auto'}}>
    <svg viewBox="0 0 1390 480" style={{position:'absolute',inset:0}}><path d="M90 230 C260 70 410 390 600 230 C780 78 930 388 1280 230" fill="none" stroke={C.green} strokeWidth="5" strokeLinecap="round" style={lineDraw(p,.04)}/></svg>
    {labels.map((item,i)=>{const x=15+i*225,y=i%2?285:95;return <Node key={item} x={x} y={y} p={p} delay={.08+i*.09} accent={accents[i]} strong={i===labels.length-1} width={190}>{item}</Node>})}
    {aec&&<div style={{position:'absolute',right:30,top:15,padding:'12px 18px',borderRadius:999,background:C.mint,color:C.green,fontSize:18,fontWeight:900,...enter(p,.72)}}>TRAZABLE · CON FUENTES</div>}
  </div>
}

function ReactLoop({ items, p }: { items:string[]; p:number }) {
  return <div style={{position:'relative',height:500,width:1280,margin:'0 auto'}}>
    <svg viewBox="0 0 1280 500" style={{position:'absolute',inset:0}}><path d="M570 72 C930 45 1110 190 990 355 C850 545 390 470 245 285 C110 110 345 32 570 72" fill="none" stroke={C.violet} strokeWidth="5" strokeLinecap="round" style={lineDraw(p,.04)}/><path d="M267 292 l-4 -30 l28 12" fill={C.violet} opacity={phase(p,.65,.85)}/></svg>
    {items.map((item,i)=>{const a=(Math.PI*2*i/items.length)-Math.PI/2;return <Node key={item} x={525+Math.cos(a)*430} y={205+Math.sin(a)*170} p={p} delay={.08+i*.09} accent={i===items.length-2?'green':i%2?'blue':'violet'} strong={i===items.length-1} width={230}>{item}</Node>})}
    <div style={{position:'absolute',left:525,top:210,width:235,textAlign:'center',...enter(p,.56)}}><b style={{display:'block',fontSize:27,color:C.ink}}>OBJETIVO</b><span style={{fontSize:20,color:C.muted}}>responder con evidencia</span></div>
  </div>
}

function Mcp({ p }: { p:number }) {
  return <div style={{display:'grid',gridTemplateColumns:'300px 180px 440px 180px 300px',alignItems:'center',justifyContent:'center',height:440}}>
    <div style={{width:280,minHeight:150,padding:'32px 24px',borderRadius:30,display:'grid',placeItems:'center',textAlign:'center',background:C.violet,color:'#fff',boxShadow:'0 24px 52px rgba(74,58,193,.22)',fontSize:28,fontWeight:900,...enter(p,.02)}}>HOST<br/><small style={{fontSize:17}}>asistente</small></div>
    <svg viewBox="0 0 180 160" style={{width:180,height:160}}><path d="M10 80 H170 M135 50 L170 80 L135 110" fill="none" stroke={C.violet} strokeWidth="6" style={lineDraw(p,.18)}/></svg>
    <div style={{padding:'40px 30px',borderRadius:36,background:C.lavender,border:`2px solid ${C.violet}44`,textAlign:'center',...enter(p,.28)}}><b style={{fontSize:30,color:C.violet}}>CLIENTE MCP</b><div style={{marginTop:24,display:'grid',gap:12}}>{['listar tools','validar schema','enviar request'].map((x,i)=><span key={x} style={{padding:'12px 18px',borderRadius:999,background:C.paper,color:C.ink,fontSize:19,fontWeight:730,opacity:phase(p,.4+i*.08,.7+i*.08)}}>{x}</span>)}</div></div>
    <svg viewBox="0 0 180 160" style={{width:180,height:160}}><path d="M10 80 H170 M135 50 L170 80 L135 110" fill="none" stroke={C.blue} strokeWidth="6" style={lineDraw(p,.52)}/></svg>
    <div style={{width:280,minHeight:150,padding:'32px 24px',borderRadius:30,display:'grid',placeItems:'center',textAlign:'center',background:C.blue,color:'#fff',boxShadow:'0 24px 52px rgba(68,101,238,.22)',fontSize:28,fontWeight:900,...enter(p,.65)}}>SERVIDOR<br/><small style={{fontSize:17}}>documentos · BIM</small></div>
  </div>
}

function Hitl({ items, p }: { items:string[]; p:number }) {
  const colors=[C.blue,C.violet,C.green,C.red]
  return <div style={{width:1280,margin:'40px auto 0'}}>{items.map((item,i)=><div key={item} style={{height:82,display:'grid',gridTemplateColumns:'250px 1fr 190px',alignItems:'center',borderBottom:`1px solid ${C.line}`,...enter(p,.06+i*.1)}}><strong style={{fontSize:25,color:colors[i]}}>{item}</strong><span style={{height:8,borderRadius:9,background:`linear-gradient(90deg,${colors[i]} ${25+i*22}%,${C.line} ${25+i*22}%)`}}/><span style={{textAlign:'right',fontSize:20,fontWeight:750,color:C.muted}}>{['clasificar','recomendar','cambiar contrato','enviar pago'][i]}</span></div>)}</div>
}

function SystemMap({ items, p }: { items:string[]; p:number }) {
  const coords=[[45,230],[190,80],[360,300],[515,85],[670,300],[825,85],[965,300],[1100,105],[1190,270]]
  return <div style={{position:'relative',height:475,width:1380,margin:'0 auto'}}>
    <svg viewBox="0 0 1380 475" style={{position:'absolute',inset:0}}><path d="M100 270 L245 120 L415 340 L570 125 L725 340 L880 125 L1020 340 L1155 145 L1250 310" fill="none" stroke={C.blue} strokeWidth="5" strokeLinejoin="round" style={lineDraw(p,.02)}/></svg>
    {items.map((item,i)=><Node key={item} x={coords[i][0]} y={coords[i][1]} p={p} delay={.06+i*.07} accent={i===items.length-1?'green':i%3===0?'violet':'blue'} strong={i===items.length-1} width={145}>{item}</Node>)}
  </div>
}

function Vision({ p }: { p:number }) {
  return <div style={{display:'grid',gridTemplateColumns:'1.25fr .75fr',gap:50,height:460}}>
    <div style={{position:'relative',borderRadius:34,overflow:'hidden',background:'linear-gradient(180deg,#DCE8F9 0 48%,#D8D1C3 48%)',...enter(p,.02)}}>
      <svg viewBox="0 0 800 460" style={{width:'100%',height:'100%'}}><path d="M75 390 V190 L230 92 L380 190 V390 Z" fill="#B9C1CF"/><path d="M355 390 V125 L555 45 L725 155 V390 Z" fill="#A7B1C3"/><path d="M0 390 H800" stroke="#8A8172" strokeWidth="8"/></svg>
      <div style={{position:'absolute',left:420,top:125,width:130,height:160,border:`5px solid ${C.green}`,opacity:phase(p,.28,.55)}}><span style={{position:'absolute',left:-5,top:-38,padding:'7px 11px',background:C.green,color:'#fff',fontSize:17,fontWeight:900}}>EPP 96%</span></div>
      <div style={{position:'absolute',left:210,top:210,width:110,height:140,border:`5px solid ${C.violet}`,opacity:phase(p,.42,.68)}}><span style={{position:'absolute',left:-5,top:-38,padding:'7px 11px',background:C.violet,color:'#fff',fontSize:17,fontWeight:900}}>PERSONA</span></div>
    </div>
    <div style={{display:'grid',alignContent:'center',gap:18}}>{['Detectar','Priorizar riesgo','Notificar','Guardar evidencia'].map((x,i)=><div key={x} style={{display:'flex',alignItems:'center',gap:18,...enter(p,.2+i*.12)}}><span style={{width:48,height:48,borderRadius:'50%',display:'grid',placeItems:'center',background:i===3?C.green:C.lavender,color:i===3?'#fff':C.violet,fontWeight:900}}>{i+1}</span><strong style={{fontSize:26,color:C.ink}}>{x}</strong></div>)}</div>
  </div>
}

function Axis({ items, p, accent='violet' }: { items:string[]; p:number; accent?:Accent }) {
  const t=tone[accent]
  return <div style={{position:'relative',height:440,width:1320,margin:'0 auto'}}>
    <svg viewBox="0 0 1320 440" style={{position:'absolute',inset:0}}>
      <path d="M70 220 H1250" stroke={C.line} strokeWidth="4"/>
      <path d="M70 220 H1250" stroke={t.main} strokeWidth="6" strokeLinecap="round" style={lineDraw(p,.04)}/>
    </svg>
    {items.map((item,i)=>{const [label,...detail]=item.split(' · ');const x=35+i*(1180/Math.max(1,items.length-1));const above=i%2===0;return <div key={item} style={{position:'absolute',left:x,top:above?92:232,width:250,...enter(p,.1+i*.09)}}>
      <span style={{display:'block',width:22,height:22,borderRadius:'50%',marginLeft:24,background:i===items.length-1?C.green:t.main,boxShadow:`0 0 0 9px ${i===items.length-1?C.mint:t.soft}`}}/>
      <strong style={{display:'block',marginTop:above?-78:26,color:C.ink,fontSize:24,lineHeight:1.12}}>{label}</strong>
      {detail.length>0&&<small style={{display:'block',marginTop:8,color:C.muted,fontSize:18,lineHeight:1.25,fontWeight:700}}>{detail.join(' · ')}</small>}
    </div>})}
  </div>
}

function Matrix({ items, p, accent='violet' }: { items:string[]; p:number; accent?:Accent }) {
  const t=tone[accent]
  return <div style={{width:1240,margin:'20px auto 0',borderTop:`2px solid ${t.main}`}}>
    {items.map((item,i)=>{const [label,...detail]=item.split(' · ');return <div key={item} style={{minHeight:72,display:'grid',gridTemplateColumns:'390px 1fr',alignItems:'center',gap:40,borderBottom:`1px solid ${C.line}`,...enter(p,.05+i*.075)}}>
      <strong style={{fontSize:26,color:i===0?t.main:C.ink}}>{label}</strong>
      <span style={{fontSize:23,color:C.muted,fontWeight:650}}>{detail.join(' · ')}</span>
    </div>})}
  </div>
}

function Layers({ items, p, accent='violet' }: { items:string[]; p:number; accent?:Accent }) {
  const t=tone[accent]
  return <div style={{height:460,display:'grid',alignContent:'center',justifyItems:'center',gap:10}}>
    {items.map((item,i)=>{const [label,...detail]=item.split(' · ');const width=760+i*(420/Math.max(1,items.length-1));return <div key={item} style={{width,height:Math.max(42,330/items.length),padding:'0 34px',display:'grid',gridTemplateColumns:'1fr auto',alignItems:'center',clipPath:'polygon(3% 0,97% 0,100% 100%,0 100%)',background:i===items.length-1?t.main:i%2?t.soft:C.paper,border:`1px solid ${i===items.length-1?t.main:C.line}`,color:i===items.length-1?'#fff':C.ink,...enter(p,.04+i*.07)}}>
      <strong style={{fontSize:22}}>{label}</strong><span style={{fontSize:18,fontWeight:720,opacity:.76}}>{detail.join(' · ')}</span>
    </div>})}
  </div>
}

function Cycle({ items, p, accent='violet', center='CICLO' }: { items:string[]; p:number; accent?:Accent; center?:string }) {
  const t=tone[accent]
  const cx=650,cy=220,rx=480,ry=165
  return <svg viewBox="0 0 1300 460" style={{width:1300,height:460,margin:'0 auto'}} aria-label="Ciclo conceptual">
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={t.main} strokeWidth="5" style={lineDraw(p,.04)}/>
    <circle cx={cx} cy={cy} r="82" fill={C.ink} opacity={phase(p,.18,.5)}/><text x={cx} y={cy+8} textAnchor="middle" fontSize="25" fontWeight="900" fill="#fff" opacity={phase(p,.25,.52)}>{center}</text>
    {items.map((item,i)=>{const a=(Math.PI*2*i/items.length)-Math.PI/2;const x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;return <g key={item} opacity={phase(p,.1+i*.065,.42+i*.065)}><circle cx={x} cy={y} r="36" fill={i===items.length-1?C.green:t.main}/><text x={x} y={y+7} textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff">{String(i+1).padStart(2,'0')}</text><text x={x+(Math.cos(a)>0?50:-50)} y={y+(Math.sin(a)>0?52:-44)} textAnchor={Math.cos(a)>0?'start':'end'} fontSize="21" fontWeight="800" fill={C.ink}>{item}</text></g>})}
  </svg>
}

function Scatter({ items, p }: { items:string[]; p:number }) {
  const centers=[[320,185],[690,300],[1010,145]], colors=[C.violet,C.blue,C.green]
  const points=Array.from({length:30},(_,i)=>{const group=i%3;const [cx,cy]=centers[group];return {group,x:cx+((i*47)%170)-85,y:cy+((i*79)%120)-60}})
  return <svg viewBox="0 0 1320 450" style={{width:1320,height:450,margin:'0 auto'}}>
    <path d="M65 30 V400 H1260" fill="none" stroke={C.line} strokeWidth="3"/>
    {centers.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="118" fill={colors[i]} opacity={.05*phase(p,.15+i*.08,.55+i*.08)}/>)}
    {points.map((pt,i)=><circle key={i} cx={pt.x} cy={pt.y} r="9" fill={colors[pt.group]} opacity={phase(p,.04+i*.015,.32+i*.015)}/>)}
    {items.slice(0,3).map((item,i)=><text key={item} x={centers[i][0]} y={centers[i][1]+138} textAnchor="middle" fontSize="22" fontWeight="850" fill={colors[i]} opacity={phase(p,.42+i*.08,.72+i*.08)}>{item}</text>)}
  </svg>
}

function Loss({ items, p }: { items:string[]; p:number }) {
  return <div style={{display:'grid',gridTemplateColumns:'1fr 330px',gap:70,height:450,alignItems:'center'}}>
    <svg viewBox="0 0 900 430" style={{width:900,height:430}}>
      <path d="M70 35 V375 H850" fill="none" stroke={C.line} strokeWidth="3"/>
      <path d="M85 75 C220 92 220 210 360 225 C515 243 520 312 820 330" fill="none" stroke={C.red} strokeWidth="7" strokeLinecap="round" style={lineDraw(p,.04)}/>
      <text x="92" y="58" fontSize="20" fontWeight="850" fill={C.red}>LOSS</text><text x="845" y="406" textAnchor="end" fontSize="19" fontWeight="760" fill={C.muted}>ITERACIONES</text>
    </svg>
    <div style={{display:'grid',gap:18}}>{items.map((item,i)=><div key={item} style={{display:'grid',gridTemplateColumns:'38px 1fr',alignItems:'center',gap:16,...enter(p,.18+i*.1)}}><span style={{width:34,height:34,borderRadius:'50%',display:'grid',placeItems:'center',background:i===items.length-1?C.green:C.rose,color:i===items.length-1?'#fff':C.red,fontWeight:900}}>{i+1}</span><b style={{fontSize:23,color:C.ink}}>{item}</b></div>)}</div>
  </div>
}

function Threshold({ items, p }: { items:string[]; p:number }) {
  const threshold=470+120*(1-ease(phase(p,.3,.7)))
  const low=[[120,330],[190,290],[250,348],[310,265],[385,310],[430,225]], high=[[560,210],[640,145],[710,245],[790,125],[870,190],[950,92],[1040,155]]
  return <svg viewBox="0 0 1180 450" style={{width:1180,height:450,margin:'0 auto'}}>
    <path d="M70 30 V390 H1110" fill="none" stroke={C.line} strokeWidth="3"/>
    {[...low,...high].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="13" fill={i<low.length?C.blue:C.red} opacity={phase(p,.04+i*.025,.36+i*.025)}/>)}
    <line x1={threshold} y1="45" x2={threshold} y2="390" stroke={C.amber} strokeWidth="7" strokeDasharray="14 10" opacity={phase(p,.25,.55)}/>
    <text x={threshold+18} y="72" fontSize="21" fontWeight="900" fill={C.amber}>{items[1]??'UMBRAL'}</text>
    <text x="210" y="420" fontSize="22" fontWeight="850" fill={C.blue}>{items[0]??'CLASE A'}</text><text x="850" y="420" fontSize="22" fontWeight="850" fill={C.red}>{items[items.length-1]??'CLASE B'}</text>
  </svg>
}

function Routing({ items, p }: { items:string[]; p:number }) {
  return <div style={{position:'relative',height:460,width:1320,margin:'0 auto'}}>
    <div style={{position:'absolute',left:535,top:120,width:250,height:210,borderRadius:'50%',display:'grid',placeItems:'center',background:C.ink,color:'#fff',fontSize:29,fontWeight:900,...enter(p,.18)}}>ROUTER</div>
    <svg viewBox="0 0 1320 460" style={{position:'absolute',inset:0}}>{items.map((_,i)=>{const y=45+i*(360/Math.max(1,items.length-1));return <g key={i}><path d={`M245 ${y+26} C390 ${y+26} 430 225 535 225`} fill="none" stroke={i%2?C.blue:C.violet} strokeWidth="3" style={lineDraw(p,.04+i*.035)}/><path d={`M785 225 C900 225 930 ${y+26} 1075 ${y+26}`} fill="none" stroke={i===items.length-1?C.green:C.blue} strokeWidth="3" style={lineDraw(p,.28+i*.035)}/></g>})}</svg>
    {items.map((item,i)=>{const [task,...model]=item.split(' · ');const y=45+i*(360/Math.max(1,items.length-1));return <div key={item}><span style={{position:'absolute',left:25,top:y,width:220,fontSize:21,fontWeight:800,color:C.ink,...enter(p,.05+i*.06)}}>{task}</span><span style={{position:'absolute',left:1080,top:y,width:220,fontSize:21,fontWeight:850,color:i===items.length-1?C.green:C.blue,...enter(p,.38+i*.06)}}>{model.join(' · ')}</span></div>})}
  </div>
}

function DocumentFlow({ items, p }: { items:string[]; p:number }) {
  return <div style={{display:'grid',gridTemplateColumns:'1fr 260px 1fr',gap:45,alignItems:'center',height:450}}>
    <div style={{position:'relative',height:380}}>{items.slice(0,Math.min(5,items.length)).map((item,i)=><div key={item} style={{position:'absolute',left:40+i*35,top:25+i*45,width:470,height:210,padding:'28px 32px',borderRadius:18,background:C.paper,border:`1px solid ${C.line}`,boxShadow:'0 20px 42px rgba(32,34,49,.08)',...enter(p,.04+i*.08)}}><b style={{fontSize:22,color:i%2?C.blue:C.violet}}>{item}</b><span style={{display:'block',width:'78%',height:8,marginTop:26,borderRadius:8,background:C.line}}/><span style={{display:'block',width:'58%',height:8,marginTop:13,borderRadius:8,background:C.line}}/></div>)}</div>
    <div style={{fontSize:54,textAlign:'center',color:C.violet,opacity:phase(p,.35,.65)}}>→</div>
    <div style={{padding:'38px 42px',borderRadius:30,background:C.mint,border:`2px solid ${C.green}55`,...enter(p,.52)}}><span style={{color:C.green,fontSize:19,fontWeight:900,letterSpacing:'.12em'}}>SALIDA TRAZABLE</span><div style={{height:11,marginTop:26,borderRadius:8,background:C.green,opacity:.28}}/><div style={{height:11,width:'88%',marginTop:14,borderRadius:8,background:C.green,opacity:.22}}/><div style={{height:11,width:'65%',marginTop:14,borderRadius:8,background:C.green,opacity:.18}}/><b style={{display:'block',marginTop:34,fontSize:22,color:C.ink}}>Fuente · página · versión</b></div>
  </div>
}

function AecCycle({ items, p }: { items:string[]; p:number }) {
  return <Cycle items={items} p={p} accent="green" center="AEC"/>
}

function ToolLandscape({ items, p }: { items:string[]; p:number }) {
  return <div style={{width:1280,margin:'14px auto 0'}}>{items.map((item,i)=>{const [provider,...detail]=item.split(' · ');return <div key={item} style={{height:78,display:'grid',gridTemplateColumns:'260px 100px 1fr',alignItems:'center',borderBottom:`1px solid ${C.line}`,...enter(p,.04+i*.075)}}><strong style={{fontSize:26,color:[C.violet,C.blue,C.green,C.amber,C.ink][i%5]}}>{provider}</strong><span style={{height:2,background:C.line,position:'relative'}}><i style={{position:'absolute',right:-7,top:-6,width:14,height:14,borderRadius:'50%',background:[C.violet,C.blue,C.green,C.amber,C.ink][i%5]}}/></span><span style={{paddingLeft:30,fontSize:22,fontWeight:720,color:C.muted}}>{detail.join(' · ')}</span></div>})}</div>
}

function Temperature({ items, p }: { items:string[]; p:number }) {
  const profiles=[[.9,.48,.22,.09],[.7,.58,.42,.25],[.48,.52,.57,.5]]
  return <div style={{height:450,display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:34,alignItems:'end'}}>{items.map((item,i)=><div key={item} style={{height:390,display:'grid',gridTemplateRows:'1fr auto',gap:24,...enter(p,.06+i*.16)}}><div style={{display:'flex',alignItems:'end',justifyContent:'center',gap:18}}>{profiles[i].map((height,j)=><span key={j} style={{width:48,height:250*height*phase(p,.22+i*.08,.72+i*.08),borderRadius:'12px 12px 3px 3px',background:j===0?[C.violet,C.blue,C.amber][i]:C.line}}/>)}</div><strong style={{textAlign:'center',fontSize:24,color:[C.violet,C.blue,C.amber][i]}}>{item}</strong></div>)}</div>
}

function Visual({ slide, p }: { slide:MasterclassSlide; p:number }) {
  const items=slide.items ?? []
  switch(slide.visual){
    case 'market': return <Market items={items} p={p}/>
    case 'timeline': return <Timeline items={items} p={p}/>
    case 'chess': return <Chess p={p}/>
    case 'quote': return <div style={{display:'grid',gridTemplateColumns:'1.2fr .8fr',gap:70,alignItems:'center',height:460}}><div style={{fontSize:58,lineHeight:1.12,fontWeight:720,color:C.ink,...enter(p,.04)}}>El nuevo rol no es producir más rápido.<br/><span style={{color:C.green}}>Es decidir mejor.</span></div><div style={{display:'grid',gap:18}}>{items.map((x,i)=><div key={x} style={{display:'flex',gap:15,alignItems:'center',...enter(p,.2+i*.09)}}><span style={{width:10,height:10,borderRadius:'50%',background:C.green}}/><span style={{fontSize:25,fontWeight:720,color:C.ink}}>{x}</span></div>)}</div></div>
    case 'journey': case 'training': case 'pipeline': case 'alignment': case 'prompt': case 'vibe': case 'diploma-loop': return <Flow items={items} p={p} accent={slide.accent}/>
    case 'tokens': return <Tokens items={items} p={p}/>
    case 'branches': return <Branches items={items} p={p}/>
    case 'regression': return <Regression p={p}/>
    case 'split': return <DataSplit p={p}/>
    case 'overfit': return <Regression p={p} overfit/>
    case 'perceptron': return <Perceptron p={p}/>
    case 'network': return <Network p={p}/>
    case 'backprop': return <Network p={p} reverse/>
    case 'embeddings': return <Embeddings p={p}/>
    case 'latent': return <Embeddings p={p} latent/>
    case 'next-token': return <Distribution items={items} p={p}/>
    case 'temperature': return <Temperature items={items} p={p}/>
    case 'attention': return <Attention items={items} p={p}/>
    case 'diffusion': return <Diffusion p={p}/>
    case 'rag': return <Rag items={items} p={p}/>
    case 'aec-rag': return <Rag items={items} p={p} aec/>
    case 'react': return <ReactLoop items={items} p={p}/>
    case 'mcp': return <Mcp p={p}/>
    case 'hitl': return <Hitl items={items} p={p}/>
    case 'system-map': return <SystemMap items={items} p={p}/>
    case 'vision': return <Vision p={p}/>
    case 'axis': return <Axis items={items} p={p} accent={slide.accent}/>
    case 'matrix': return <Matrix items={items} p={p} accent={slide.accent}/>
    case 'layers': return <Layers items={items} p={p} accent={slide.accent}/>
    case 'cycle': return <Cycle items={items} p={p} accent={slide.accent}/>
    case 'scatter': return <Scatter items={items} p={p}/>
    case 'loss': return <Loss items={items} p={p}/>
    case 'threshold': return <Threshold items={items} p={p}/>
    case 'routing': return <Routing items={items} p={p}/>
    case 'document': return <DocumentFlow items={items} p={p}/>
    case 'aec-cycle': return <AecCycle items={items} p={p}/>
    case 'tool-landscape': return <ToolLandscape items={items} p={p}/>
    case 'roi': return <Flow items={items} p={p} accent={slide.accent}/>
    case 'universe': {
      const sizes=[430,330,230,135]
      return <div style={{position:'relative',height:470,width:900,margin:'0 auto'}}>{items.map((x,i)=><div key={x} style={{position:'absolute',left:'50%',top:'50%',width:sizes[i],height:sizes[i],translate:'-50% -50%',borderRadius:'50%',border:`3px solid ${[C.violet,C.blue,C.green,C.amber][i]}66`,background:`${[C.lavender,C.sky,C.mint,C.sand][i]}${i===3?'':'99'}`,display:'grid',placeItems:'start center',paddingTop:26+i*8,color:[C.violet,C.blue,C.green,C.amber][i],fontSize:21,fontWeight:850,transform:`scale(${phase(p,.05+i*.09,.42+i*.09)})`}}>{x}</div>)}</div>
    }
    case 'features': {
      return <div style={{display:'grid',gridTemplateColumns:'1fr 240px 1fr',alignItems:'center',height:440,gap:40}}><div style={{display:'grid',gap:16}}>{items.slice(0,-1).map((x,i)=><div key={x} style={{padding:'17px 22px',borderLeft:`5px solid ${i%2?C.blue:C.violet}`,fontSize:24,fontWeight:720,color:C.ink,background:C.paper,...enter(p,.04+i*.08)}}>{x}</div>)}</div><div style={{width:190,height:190,borderRadius:'50%',display:'grid',placeItems:'center',background:C.ink,color:'#fff',fontSize:28,fontWeight:900,...enter(p,.38)}}>MODELO</div><div style={{padding:'45px 35px',borderRadius:32,background:C.mint,border:`2px solid ${C.green}`,textAlign:'center',...enter(p,.62)}}><span style={{fontSize:20,color:C.green,fontWeight:850}}>LABEL</span><strong style={{display:'block',marginTop:16,fontSize:34,color:C.ink}}>{items[items.length - 1]}</strong></div></div>
    }
    case 'generative': case 'memory': case 'rag-tune': case 'shots': {
      return <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:70,height:430,alignItems:'stretch'}}>{items.slice(0,2).map((x,i)=>{const [a,b]=x.split(' · ');return <div key={x} style={{position:'relative',padding:'55px 48px',borderRadius:36,background:i?C.mint:C.lavender,border:`1px solid ${i?C.green:C.violet}44`,...enter(p,.08+i*.18)}}><span style={{position:'absolute',right:30,top:24,fontSize:84,fontWeight:900,color:i?C.green:C.violet,opacity:.13}}>0{i+1}</span><strong style={{display:'block',fontSize:42,color:i?C.green:C.violet}}>{a}</strong><p style={{marginTop:24,fontSize:27,lineHeight:1.38,color:C.ink,fontWeight:660}}>{b}</p></div>})}</div>
    }
    case 'multimodal': case 'agent': case 'multiagent': {
      const center=slide.visual==='agent'?'AGENTE':slide.visual==='multiagent'?'OBJETIVO':'MODELO'
      const radius=slide.visual==='multiagent'?300:260
      return <div style={{position:'relative',height:460,width:1100,margin:'0 auto'}}><div style={{position:'absolute',left:450,top:145,width:200,height:200,borderRadius:'50%',display:'grid',placeItems:'center',background:C.ink,color:'#fff',fontSize:30,fontWeight:900,boxShadow:'0 28px 64px rgba(32,34,49,.2)',...enter(p,.05)}}>{center}</div>{items.map((x,i)=>{const a=(Math.PI*2*i/items.length)-Math.PI/2;return <Node key={x} x={500+Math.cos(a)*radius-105} y={195+Math.sin(a)*170-35} p={p} delay={.15+i*.08} accent={i===items.length-1?'green':i%2?'blue':'violet'} width={210}>{x}</Node>})}</div>
    }
    case 'transformer': case 'hierarchy': case 'maturity': case 'scale': case 'passport': case 'takeaways': case 'paradigms': case 'compression': case 'generalize': case 'evals': case 'guardrails': case 'api': case 'vectors': {
      const t=tone[slide.accent??'violet'];
      return <div style={{height:450,display:'flex',alignItems:'flex-end',justifyContent:'center',gap:18}}>{items.map((x,i)=>{const h=120+i*(260/Math.max(1,items.length-1));return <div key={x} style={{width:Math.min(230,1100/items.length),height:h,padding:'22px 18px',borderRadius:'24px 24px 8px 8px',background:i===items.length-1?t.soft:C.paper,border:`1px solid ${i===items.length-1?t.main:C.line}`,display:'flex',alignItems:'flex-end',color:i===items.length-1?t.main:C.ink,fontSize:20,fontWeight:800,lineHeight:1.2,...enter(p,.04+i*.08)}}>{x}</div>})}</div>
    }
    case 'hallucination': return <div style={{display:'grid',gridTemplateColumns:'1fr 100px 1fr',alignItems:'center',height:430}}><div style={{padding:44,borderRadius:34,background:C.rose,border:`1px solid ${C.red}44`,...enter(p,.04)}}><span style={{color:C.red,fontWeight:900,fontSize:20}}>PLAUSIBLE</span><p style={{marginTop:22,fontSize:31,lineHeight:1.35,color:C.ink,fontWeight:710}}>“La norma exige exactamente 14 días.”</p><span style={{display:'block',marginTop:28,color:C.red,fontSize:22,fontWeight:850}}>sin fuente verificable</span></div><div style={{fontSize:55,textAlign:'center',color:C.muted}}>≠</div><div style={{padding:44,borderRadius:34,background:C.mint,border:`1px solid ${C.green}44`,...enter(p,.36)}}><span style={{color:C.green,fontWeight:900,fontSize:20}}>VERDADERO</span><p style={{marginTop:22,fontSize:31,lineHeight:1.35,color:C.ink,fontWeight:710}}>Respuesta anclada en documento vigente.</p><span style={{display:'block',marginTop:28,color:C.green,fontSize:22,fontWeight:850}}>cita + validación + HITL</span></div></div>
    case 'closing': case 'cover': return null
    default: return <Flow items={items.length?items:['Dato','Modelo','Decisión']} p={p} accent={slide.accent}/>
  }
}

function StudioRegion({ children, enabled, name, style }: {
  children: ReactNode
  enabled: boolean
  name: string
  style: CSSProperties
}) {
  const { isRendering } = useRemotionEnvironment()
  if (enabled && !isRendering) {
    const { opacity, transform, translate, scale, rotate, ...editableStyle } = style
    const motionStyle: CSSProperties = { opacity, transform, translate, scale, rotate }
    return <Interactive.Div name={name} style={editableStyle}>
      <div style={{ width: '100%', height: '100%', ...motionStyle }}>{children}</div>
    </Interactive.Div>
  }
  return <div style={style}>{children}</div>
}

const layerOrder: KnowledgeLayer[] = ['principle', 'pattern', 'architecture', 'product']

function LayerLegend({ active, p }: { active?: KnowledgeLayer; p: number }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    {layerOrder.map((layer, index) => {
      const meta = KNOWLEDGE_LAYERS[layer]
      const activeLayer = layer === active
      return <div key={layer} style={{
        minWidth: activeLayer ? 142 : 8,
        height: 28,
        padding: activeLayer ? '0 12px' : 0,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 999,
        overflow: 'hidden',
        background: activeLayer ? C.lavender : C.line,
        border: `1px solid ${activeLayer ? `${C.violet}3D` : 'transparent'}`,
        color: C.violet,
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '.1em',
        textTransform: 'uppercase',
        opacity: phase(p, .04 + index * .035, .35 + index * .035),
      }}>{activeLayer ? meta.short : ''}</div>
    })}
  </div>
}

function BlockProgress({ blockNumber = 1, p }: { blockNumber?: number; p: number }) {
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 4, width: 430 }}>
    {Array.from({ length: 16 }, (_, index) => {
      const current = index + 1 === blockNumber
      const passed = index + 1 < blockNumber
      return <span key={index} style={{
        height: current ? 5 : 3,
        alignSelf: 'center',
        borderRadius: 8,
        background: current ? C.violet : passed ? `${C.violet}42` : C.line,
        transformOrigin: 'left',
        transform: `scaleX(${phase(p, .02 + index * .012, .25 + index * .012)})`,
      }} />
    })}
  </div>
}

function ModeStamp({ mode, p }: { mode: PresentationMode; p: number }) {
  const meta = presentationModes[mode]
  return <div style={{
    position: 'absolute',
    zIndex: 4,
    right: 18,
    top: 16,
    minWidth: mode === 'technical' ? 212 : 164,
    padding: '10px 13px',
    display: 'grid',
    gridTemplateColumns: '28px 1fr',
    gap: 10,
    alignItems: 'center',
    borderRadius: mode === 'technical' ? 10 : 999,
    background: mode === 'technical' ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.86)',
    border: `1px solid ${meta.border}`,
    boxShadow: mode === 'technical' ? `4px 4px 0 ${C.violet}14` : 'none',
    fontFamily: meta.fontFamily,
    ...enter(p, .14),
  }}>
    <span style={{
      display: 'grid',
      placeItems: 'center',
      width: 28,
      height: 28,
      borderRadius: mode === 'technical' ? 7 : '50%',
      background: mode === 'bridge' ? C.sky : C.lavender,
      color: meta.accent,
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: '.08em',
    }}>{mode === 'technical' ? '</>' : String(mode === 'theory' ? 1 : 2).padStart(2, '0')}</span>
    <span>
      <strong style={{ display: 'block', color: C.ink, fontSize: 12, fontWeight: 760, letterSpacing: '.1em', textTransform: 'uppercase' }}>{meta.label}</strong>
      <small style={{ display: 'block', marginTop: 2, color: meta.accent, fontSize: 11, fontWeight: 650, letterSpacing: '.08em' }}>{meta.intent}</small>
    </span>
  </div>
}

function InsightRail({ slide, p }: { slide: MasterclassSlide; p: number }) {
  const cards = [
    { label: 'Criterio de decisión', value: slide.criterion ?? 'Ubica el concepto en la capa correcta antes de elegir una herramienta.' },
    { label: 'Aplicación AEC', value: slide.aecExample ?? 'Conecta entrada, transformación, resultado y responsable humano.' },
  ]
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, height: '100%' }}>
    {cards.map((card, index) => <div key={card.label} style={{
      position: 'relative',
      padding: '18px 24px 18px 28px',
      borderRadius: 16,
      overflow: 'hidden',
      background: index === 0 ? C.paper : C.lavender,
      border: `1px solid ${index === 0 ? C.line : `${C.violet}2E`}`,
      ...enter(p, .52 + index * .08),
    }}>
      <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: index === 0 ? C.ink : C.violet }} />
      <span style={{ display: 'block', color: index === 0 ? C.muted : C.violet, fontSize: 12, fontWeight: 750, letterSpacing: '.15em', textTransform: 'uppercase' }}>{card.label}</span>
      <p style={{ margin: '8px 0 0', color: C.ink, fontSize: 18, lineHeight: 1.34, fontWeight: 560 }}>{card.value}</p>
    </div>)}
  </div>
}

function CoverMap({ p }: { p: number }) {
  const layers: Array<{ name: string; detail: string; accent: Accent }> = [
    { name: 'Principios', detail: 'por qué funciona', accent: 'violet' },
    { name: 'Patrones', detail: 'cómo resolverlo', accent: 'blue' },
    { name: 'Arquitectura', detail: 'cómo confiar', accent: 'violet' },
    { name: 'Productos', detail: 'con qué ejecutarlo', accent: 'blue' },
  ]
  return <div style={{ position: 'relative', width: 650, height: 620, padding: 28, borderRadius: 28, background: 'rgba(255,255,255,.76)', border: `1px solid ${C.line}`, boxShadow: '0 18px 44px rgba(30,20,60,.065)' }}>
    <div style={{ position: 'absolute', inset: 28, borderRadius: 22, background: `linear-gradient(145deg, ${C.lavender}, ${C.paper} 54%, ${C.sky})`, opacity: .9, transform: `scale(${.97 + phase(p,.02,.6)*.03})` }} />
    <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: '100%', alignContent: 'center' }}>
    {layers.map((layer, index) => {
      const t = tone[layer.accent]
      return <div key={layer.name} style={{
        minHeight: 180,
        padding: '28px 26px',
        borderRadius: 18,
        background: index === 0 ? C.violet : 'rgba(255,255,255,.9)',
        border: `1px solid ${index === 0 ? C.violet : C.line}`,
        boxShadow: index === 0 ? `0 16px 36px ${C.violet}24` : 'none',
        ...enter(p, .24 + index * .08),
      }}>
        <span style={{ display: 'block', color: index === 0 ? 'rgba(255,255,255,.68)' : C.faint, fontSize: 12, fontWeight: 700, letterSpacing: '.16em' }}>0{index + 1}</span>
        <strong style={{ display: 'block', marginTop: 32, color: index === 0 ? '#fff' : t.main, fontSize: 27, fontWeight: 540 }}>{layer.name}</strong>
        <span style={{ display: 'block', marginTop: 8, color: index === 0 ? 'rgba(255,255,255,.78)' : C.muted, fontSize: 16, fontWeight: 500 }}>{layer.detail}</span>
      </div>
    })}
    </div>
  </div>
}

export function MasterclassScene({
  slide,
  progress,
  index,
  total,
  logoSrc,
  studioInteractive = false,
  showLayerRail = true,
  showSource = true,
  motionScale = 1,
}: {
  slide: MasterclassSlide
  progress: number
  index: number
  total: number
  logoSrc: string
  studioInteractive?: boolean
  showLayerRail?: boolean
  showSource?: boolean
  motionScale?: number
}) {
  const p=clamp(progress * motionScale)
  if(slide.visual==='divider') return <div style={shellStyle}><Backdrop p={p} accent={slide.accent}/><Divider slide={slide} p={p}/></div>
  if(slide.visual==='cover') return <div style={shellStyle}>
    <Backdrop p={p} accent="violet"/>
    <StudioRegion enabled={studioInteractive} name="Portada · Marca" style={{position:'absolute',left:94,top:62,width:190,height:66,...enter(p,.02)}}>
      <img src={logoSrc} alt="AECODE" style={{width:178,height:'auto'}}/>
    </StudioRegion>
    <StudioRegion enabled={studioInteractive} name="Portada · Título y promesa" style={{position:'absolute',left:94,top:206,width:1030,...enter(p,.08)}}>
      <div style={{color:C.blue,fontFamily:'Inter, Arial, sans-serif',fontSize:17,fontWeight:700,letterSpacing:'.22em',textTransform:'uppercase'}}>{slide.eyebrow}</div>
      <h1 style={{margin:'30px 0 0',fontSize:100,lineHeight:.98,letterSpacing:'-.065em',fontWeight:450,color:C.ink}}>Mapa maestro<br/><span style={{background:`linear-gradient(90deg,${C.violet},${C.blue})`,WebkitBackgroundClip:'text',color:'transparent'}}>de IA moderna</span></h1>
      <p style={{width:920,marginTop:38,fontSize:27,lineHeight:1.5,color:C.muted,fontWeight:450}}>{slide.lead}</p>
      <div style={{display:'flex',gap:10,marginTop:36}}>{['160 conceptos','16 bloques','4 capas'].map((item, itemIndex)=><span key={item} style={{padding:'12px 17px',borderRadius:12,background:itemIndex===0?C.violet:C.paper,color:itemIndex===0?'#fff':C.ink,border:`1px solid ${itemIndex===0?C.violet:C.line}`,fontSize:15,fontWeight:650,...enter(p,.38+itemIndex*.06)}}>{item}</span>)}</div>
    </StudioRegion>
    <StudioRegion enabled={studioInteractive} name="Portada · Mapa de cuatro capas" style={{position:'absolute',right:92,top:178,width:650,height:620}}>
      <CoverMap p={p}/>
    </StudioRegion>
    <div style={{position:'absolute',left:94,right:94,bottom:54,display:'grid',gridTemplateColumns:'auto 1fr auto',alignItems:'center',gap:24,color:C.faint,fontFamily:'Inter, Arial, sans-serif',fontSize:13,fontWeight:650,letterSpacing:'.14em'}}><span>APRENDE</span><i style={{height:1,background:`linear-gradient(90deg,${C.violet},${C.blue},transparent)`}}/><span>APLICA · EVIDENCIA · VERIFICA</span></div>
  </div>
  if(slide.visual==='closing') return <div style={shellStyle}>
    <Backdrop p={p} accent="violet"/>
    <StudioRegion enabled={studioInteractive} name="Cierre · Marca" style={{position:'absolute',left:94,top:62,width:190,height:66,...enter(p,.02)}}><img src={logoSrc} alt="AECODE" style={{width:178,height:'auto'}}/></StudioRegion>
    <StudioRegion enabled={studioInteractive} name="Cierre · Tesis" style={{position:'absolute',inset:'145px 105px 120px',display:'grid',placeItems:'center',textAlign:'center',...enter(p,.08)}}>
      <div>
        <span style={{color:C.blue,fontFamily:'Inter, Arial, sans-serif',fontSize:17,fontWeight:700,letterSpacing:'.22em'}}>LA IDEA CENTRAL</span>
        <h1 style={{maxWidth:1500,margin:'34px auto 0',fontSize:88,lineHeight:1.05,letterSpacing:'-.056em',fontWeight:470,color:C.ink}}>{slide.title}</h1>
        <p style={{maxWidth:1220,margin:'38px auto 0',fontSize:29,lineHeight:1.5,color:C.muted,fontWeight:450}}>{slide.lead}</p>
        <div style={{display:'flex',justifyContent:'center',gap:10,marginTop:48}}>{layerOrder.map((layer, layerIndex)=>{const meta=KNOWLEDGE_LAYERS[layer];return <span key={layer} style={{padding:'12px 17px',borderRadius:12,background:layerIndex===0?C.violet:C.paper,color:layerIndex===0?'#fff':C.ink,border:`1px solid ${layerIndex===0?C.violet:C.line}`,fontSize:15,fontWeight:650,...enter(p,.42+layerIndex*.07)}}>{meta.short}</span>})}</div>
        <span style={{display:'block',width:230,height:3,borderRadius:9,margin:'48px auto 0',background:`linear-gradient(90deg,${C.violet},${C.blue})`,transform:`scaleX(${phase(p,.62,.94)})`}}/>
      </div>
    </StudioRegion>
  </div>
  const presentationMode = presentationModeFor(slide.visual)
  const modeMeta = presentationModes[presentationMode]
  const technicalGrid = presentationMode === 'technical'
    ? `linear-gradient(${C.violet}0D 1px, transparent 1px), linear-gradient(90deg, ${C.violet}0D 1px, transparent 1px)`
    : undefined
  return <div style={shellStyle}>
    <Backdrop p={p} accent={slide.accent}/>
    <StudioRegion enabled={studioInteractive} name={`Concepto ${slide.conceptNumber ?? index} · Marca`} style={{position:'absolute',left:88,top:52,width:158,height:58}}>
      <img src={logoSrc} alt="AECODE" style={{width:150,height:'auto',opacity:.96}}/>
    </StudioRegion>
    <div style={{position:'absolute',left:284,top:71}}><BlockProgress blockNumber={slide.blockNumber} p={p}/></div>
    {showLayerRail && <StudioRegion enabled={studioInteractive} name={`Concepto ${slide.conceptNumber ?? index} · Capa`} style={{position:'absolute',right:318,top:58}}><LayerLegend active={slide.layer} p={p}/></StudioRegion>}
    <div style={{position:'absolute',right:88,top:66,color:C.faint,fontFamily:'Inter, Arial, sans-serif',fontSize:14,fontWeight:650,letterSpacing:'.15em'}}>CONCEPTO {String(slide.conceptNumber ?? index+1).padStart(3,'0')} / 160</div>
    <StudioRegion enabled={studioInteractive} name={`Concepto ${slide.conceptNumber ?? index} · Título`} style={{position:'absolute',left:88,right:88,top:128,height:182,...enter(p,.01)}}>
      <div style={{color:modeMeta.accent,fontFamily:'Inter, Arial, sans-serif',fontSize:15,fontWeight:700,letterSpacing:'.18em',textTransform:'uppercase'}}>{slide.eyebrow} · {slide.module}</div>
      <h1 style={{maxWidth:1600,margin:'16px 0 0',fontSize:61,lineHeight:1.03,letterSpacing:'-.052em',fontWeight:490,color:C.ink,textWrap:'balance'}}>{slide.title}</h1>
      {slide.lead&&<p style={{maxWidth:1500,marginTop:14,fontSize:22,lineHeight:1.42,color:C.muted,fontWeight:450}}>{slide.lead}</p>}
    </StudioRegion>
    <StudioRegion enabled={studioInteractive} name={`Concepto ${slide.conceptNumber ?? index} · Diagrama`} style={{
      position:'absolute',
      left:88,
      right:88,
      top:324,
      height:438,
      overflow:'hidden',
      borderRadius:presentationMode === 'technical' ? 18 : 24,
      background:modeMeta.surface,
      backgroundImage:technicalGrid,
      backgroundSize:presentationMode === 'technical' ? '32px 32px' : undefined,
      border:`1px solid ${modeMeta.border}`,
      boxShadow:presentationMode === 'technical' ? `6px 6px 0 ${C.violet}12` : 'none',
    }}>
      <ModeStamp mode={presentationMode} p={p}/>
      <div style={{width:'112%',marginLeft:'-6%',paddingTop:8,transform:'scale(.88)',transformOrigin:'top center'}}><Visual slide={slide} p={p}/></div>
    </StudioRegion>
    <StudioRegion enabled={studioInteractive} name={`Concepto ${slide.conceptNumber ?? index} · Criterio y aplicación`} style={{position:'absolute',left:88,right:88,bottom:76,height:132}}>
      <InsightRail slide={slide} p={p}/>
    </StudioRegion>
    {showSource&&slide.source&&<div style={{position:'absolute',left:88,bottom:31,maxWidth:1460,color:C.faint,fontSize:13,fontWeight:550}}>Fuente editorial: {slide.source}</div>}
    <div style={{position:'absolute',right:88,bottom:31,color:C.faint,fontFamily:'Inter, Arial, sans-serif',fontSize:13,fontWeight:650,letterSpacing:'.08em'}}>ESCENA {String(index+1).padStart(3,'0')} / {String(total).padStart(3,'0')}</div>
  </div>
}

const shellStyle: CSSProperties={position:'relative',width:1920,height:1080,overflow:'hidden',background:C.bg,fontFamily:'Manrope, Inter, Arial, sans-serif',color:C.ink,textRendering:'optimizeLegibility'}

function Backdrop({p}:{p:number;accent?:Accent}){
  return <><div style={{position:'absolute',inset:0,background:`linear-gradient(180deg,${C.paper} 0%,${C.paper} 54%,${C.bg} 100%)`}}/><div style={{position:'absolute',inset:0,backgroundImage:`linear-gradient(${C.violet}0A 1px,transparent 1px),linear-gradient(90deg,${C.violet}0A 1px,transparent 1px)`,backgroundSize:'72px 72px',maskImage:'linear-gradient(to bottom,black,transparent 76%)',opacity:.42,transform:`translateY(${(1-p)*5}px)`}}/><div style={{position:'absolute',left:'54%',right:'-8%',bottom:'-42%',height:'62%',borderRadius:'50%',background:`radial-gradient(circle,${C.lavender},transparent 70%)`,opacity:.72}}/></>
}
