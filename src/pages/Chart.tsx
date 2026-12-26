import { useState } from 'react'
import { motion } from 'motion/react'
import { bare, Face, skins } from '../components/Face'
import { Button, LinkButton, PageTop } from '../components/ui'
import { getClass } from '../lib/pricing'
import { useStore } from '../lib/store'
import { shades, type Look } from '../shop'

type Part = 'shadow' | 'lip' | 'blush'
const parts: [Part, string][] = [['shadow', 'Eyes'], ['lip', 'Lips'], ['blush', 'Cheeks']]
const start = { ...bare, brow: .5, shadow: '#7f7bd8', lip: '#e0506a', skin: 1 }

/** Suggests the class that teaches most of what's on the face. */
function match(l: Look) {
  if (l.shadow && l.liner && l.lip && l.blush) return 'evening'
  if (l.shadow || l.liner) return 'eyes'
  if (l.lip || l.blush) return 'everyday'
  return l.glow ? 'skin' : l.brow > .5 ? 'brows' : 'everyday'
}

export function Chart() {
  const { form, setField } = useStore()
  const [part, setPart] = useState<Part>('shadow')
  let look: Look & { skin: number } = start
  try { look = { ...start, ...JSON.parse(form.chart ?? '{}') } } catch { /* start fresh */ }
  const set = (x: Partial<typeof look>) => setField('chart', JSON.stringify({ ...look, ...x }))
  const any = () => shades[Math.floor(Math.random() * shades.length)][1]
  const c = getClass(match(look))
  const chosen = shades.find(s => s[1] === look[part])?.[0]
  return <>
    <PageTop title="Face chart" text="Pick a part of the face, then a shade. We’ll suggest the class that teaches it." />
    <section className="gutter pb-24"><div className="wide grid items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div className="mx-auto aspect-square w-full max-w-[600px] overflow-hidden rounded-[50%] bg-[#f3b9a6] px-[10%] pt-[7%]"><Face look={look} skin={look.skin} /></div>
      <div className="grid gap-7">
        <div className="rounded-[28px] bg-berry p-4 text-butter sm:p-6">
          <div role="group" aria-label="Part of the face" className="mb-4 flex gap-1">{parts.map(([id, t]) => <button key={id} aria-pressed={part === id} onClick={() => setPart(id)} className={`relative min-h-11 flex-1 rounded-full font-bold ${part === id ? 'text-berry' : ''}`}>
            {part === id && <motion.span layoutId="part" className="absolute inset-0 rounded-full bg-butter" />}<span className="relative">{t}</span></button>)}</div>
          <div role="group" aria-label="Shades" className="grid grid-cols-4 gap-2.5">{shades.map(([n, hex]) => <motion.button key={n} whileTap={{ scale: .9 }} aria-label={n} title={n} aria-pressed={look[part] === hex} onClick={() => set({ [part]: hex })}
            className="aspect-[1.4] rounded-xl shadow-[inset_0_3px_7px_#0006,inset_0_-2px_2px_#fff4] ring-butter ring-offset-3 ring-offset-berry aria-pressed:ring-3" style={{ background: `radial-gradient(ellipse at 30% 18%, #ffffff55, #fff0 58%), ${hex}` }} />)}</div>
          <div className="mt-3 flex min-h-11 items-center justify-between"><span aria-live="polite">{chosen ?? 'No colour'}</span>{look[part] && <button className="min-h-11 font-bold underline underline-offset-4" onClick={() => set({ [part]: '' })}>Wipe off</button>}</div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 font-medium">Brows<input id="brow" type="range" min="0" max="1" step=".1" value={look.brow} onChange={e => set({ brow: +e.target.value })} className="h-11 w-full accent-berry" /></label>
          <fieldset><legend className="mb-2 font-medium">Skin</legend><div className="flex gap-2">{skins.map((s, i) => <button key={s.name} aria-label={s.name} aria-pressed={look.skin === i} onClick={() => set({ skin: i })} className="size-11 rounded-full ring-berry ring-offset-3 ring-offset-butter aria-pressed:ring-3" style={{ background: s.face }} />)}</div></fieldset>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button tone={look.liner ? 'berry' : 'line'} aria-pressed={look.liner} onClick={() => set({ liner: !look.liner })}>Winged liner</Button>
          <Button tone={look.glow ? 'berry' : 'line'} aria-pressed={look.glow} onClick={() => set({ glow: !look.glow })}>Highlighter</Button>
          <Button tone="line" onClick={() => set({ shadow: any(), lip: any(), blush: any(), liner: Math.random() > .5, glow: Math.random() > .5 })}>Surprise me</Button>
          <Button tone="line" onClick={() => set(bare)}>Start clean</Button>
        </div>
        <div aria-live="polite" className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-milk p-6"><div><p>Learn this look in</p><p className="font-display text-3xl">{c.name}</p></div><LinkButton to={`class-${c.id}`}>See the class</LinkButton></div>
      </div>
    </div></section>
  </>
}
