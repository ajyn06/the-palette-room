import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Band, Button, DriftPhoto, LinkButton, Modal, PageTop, Photo } from '../components/ui'
import { useAuth } from '../lib/auth'
import { gallery } from '../lib/images'
import { money } from '../lib/pricing'
import { useStore } from '../lib/store'
import { captions, questions, studio } from '../shop'

const run = [
  ['Arrive and settle in', 'Find your place, your mirror and your tools, and tell us what you’d like to learn.'],
  ['Watch one step', 'The teacher shows a single step and explains why it works.'],
  ['Do it yourself', 'You repeat it on your own face while we help you adjust.'],
  ['Take it home', 'Leave with your steps written down, so you can do it again tomorrow.'],
]

function Questions() {
  const [open, setOpen] = useState(0)
  return <Band className="bg-milk"><div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20"><h2 className="mid">Before you come</h2>
    <div>{questions.map((x, i) => <div key={x.q} className="border-b-2 border-berry/20">
      <button id={`q-${i}`} aria-expanded={open === i} aria-controls={`a-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-xl font-bold">{x.q}<motion.span aria-hidden animate={{ rotate: open === i ? 45 : 0 }} className="text-3xl leading-none font-medium">+</motion.span></button>
      <div id={`a-${i}`} role="region" aria-labelledby={`q-${i}`}><AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden"><p className="max-w-[60ch] pb-6 text-lg">{x.a}</p></motion.div>}</AnimatePresence></div>
    </div>)}</div></div></Band>
}

export function Studio() {
  const { on } = useStore()
  return <>
    <PageTop title="A small room for learning makeup" text="Eight seats, eight mirrors and plenty of colour. Nobody sits at the back." />
    <DriftPhoto className="h-[70vw] max-h-[680px] rounded-t-[50%_30%]" shot={{ file: 'gallery/img11', x: 50, y: 57, alt: 'Applying makeup at a mirror in a yellow jacket' }} />
    <Band className="bg-berry text-butter"><h2 className="mid mb-12">How a class runs</h2>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{run.map(([t, d], i) => <li key={t} className="grid content-start gap-3"><span className="font-display text-7xl leading-none">{i + 1}</span><h3 className="text-[28px]">{t}</h3><p>{d}</p></li>)}</ol></Band>
    {on('faq') && <Questions />}
    <Band><div className="grid justify-items-start gap-6"><h2 className="mid">Come and sit down</h2><p className="text-lg">{studio.address}, {studio.phone}, {studio.email}</p><LinkButton to="classes">See classes and dates</LinkButton></div></Band>
  </>
}

export function Gallery() {
  const [at, setAt] = useState<number | null>(null)
  const go = (by: number) => setAt(i => i === null ? i : (i + by + gallery.length) % gallery.length)
  useEffect(() => {
    if (at === null) return
    const key = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [at === null])
  const alt = (id: string) => captions[id] ?? id.replace(/[-_]+/g, ' ')
  return <>
    <PageTop title="Gallery" text="Colour, tools and hands at work. Open a photo to see it full size." />
    <div className="gutter pb-24"><div className="wide columns-1 gap-5 sm:columns-2 lg:columns-3">{gallery.map((g, i) => <button key={g.id} onClick={() => setAt(i)} aria-label={`Open photo: ${alt(g.id)}`} className="group mb-5 block w-full overflow-hidden rounded-3xl">
      <img src={g.src} srcSet={`${g.small} 800w, ${g.src} 1800w`} sizes="(max-width: 640px) 100vw, 50vw" alt="" loading="lazy" className="block w-full transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" /></button>)}</div>
      {!gallery.length && <p className="wide text-lg">Add photos to the images/gallery folder and they’ll appear here.</p>}</div>
    <AnimatePresence>{at !== null && gallery[at] && <Modal key="photo" kind="photo" label={alt(gallery[at].id)} onClose={() => setAt(null)}>
      <motion.img key={at} initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} src={gallery[at].src} alt={alt(gallery[at].id)} className="block max-h-[78vh] max-w-full rounded-2xl" />
      <div className="mt-4 flex justify-center gap-2.5"><Button tone="line" onClick={() => go(-1)}>Previous</Button><Button tone="butter" onClick={() => setAt(null)}>Close</Button><Button tone="line" onClick={() => go(1)}>Next</Button></div>
    </Modal>}</AnimatePresence>
  </>
}

export function Groups() {
  const { form, setField } = useStore()
  const { user } = useAuth()
  const [asked, setAsked] = useState(false)
  const bind = (id: string, start = '') => ({ id, className: 'field', value: form[id] ?? start, onChange: (e: { target: { value: string } }) => setField(id, e.target.value) })
  const label = 'grid gap-1.5 font-medium'
  return <section className="gutter pt-8 pb-24"><div className="wide grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
    <div className="grid gap-6"><h1 tabIndex={-1} className="text-[clamp(44px,6vw,84px)]">Bring your own crowd</h1><p className="max-w-[46ch] text-lg">A private class for a hen party, birthday, team day or wedding morning practice.</p>
      <ul className="grid list-disc gap-2 pl-5 text-lg"><li>4 to 12 people</li><li>At the studio or at your place</li><li>Two hours, on any look you choose</li><li>From {money(studio.partyPrice)} per person</li></ul>
      <Photo eager shot={{ file: 'gallery/img13', x: 50, y: 48, alt: 'Applying base with a compact mirror against a red wall' }} className="aspect-[1.5] rounded-[50%]" /></div>
    <form className="grid gap-4 rounded-3xl bg-milk p-6 sm:grid-cols-2 sm:p-8" onSubmit={e => { e.preventDefault(); setAsked(true) }}>
      <h2 className="text-3xl sm:col-span-2">Ask for a date</h2>
      <label className={label}>Your name<input required autoComplete="name" {...bind('f-name', user?.name)} /></label>
      <label className={label}>Email<input required type="email" autoComplete="email" {...bind('f-email', user?.email)} /></label>
      <label className={label}>Occasion<select {...bind('f-occasion', 'Hen party')}>{['Hen party', 'Birthday', 'Wedding', 'Team day', 'Something else'].map(o => <option key={o}>{o}</option>)}</select></label>
      <label className={label}>Group size<input required type="number" min={4} max={12} {...bind('f-size', '6')} /></label>
      <label className={`${label} sm:col-span-2`}>Anything we should know?<textarea rows={4} {...bind('f-more')} /></label>
      <Button type="submit" className="sm:col-span-2">Ask for a date</Button>
      <p role="status" className="sm:col-span-2">{asked && 'This is a demo site, so nothing was sent.'}</p>
    </form></div></section>
}
