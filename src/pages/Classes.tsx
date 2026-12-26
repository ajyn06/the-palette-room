import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Band, Button, PageTop, Photo, TextLink } from '../components/ui'
import { getClass, money, nextDates, niceDate } from '../lib/pricing'
import { useStore } from '../lib/store'
import { bundles, classes, type ClassItem } from '../shop'

export const ClassCard = ({ c }: { c: ClassItem }) => <a href={`#class-${c.id}`} className="group grid content-start gap-4">
  <Photo zoomOnHover shot={c.photo} className="aspect-[4/5] rounded-t-[50%]" />
  <div className="grid gap-1.5">
    <div className="flex items-baseline justify-between gap-3"><h3 className="text-[28px] underline-offset-6 group-hover:underline">{c.name}</h3><b className="text-lg">{money(c.price)}</b></div>
    <p>{c.text}</p>
    <p className="flex items-center gap-2 text-[15px] font-bold"><span className="size-4 rounded-full" style={{ background: c.color }} />Next on {niceDate(nextDates(c)[0])}, {c.length}</p>
  </div>
</a>

export function Classes() {
  const [group, setGroup] = useState('All')
  return <>
    <PageTop title="Find your class" text="Everything is hands-on, with all makeup and tools provided.">
      <div role="group" aria-label="Filter classes" className="mt-2 flex flex-wrap gap-1.5">
        {['All', ...new Set(classes.map(c => c.group))].map(g => <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}
          className={`relative min-h-11 rounded-full px-4.5 font-medium transition-colors ${g === group ? 'text-butter' : ''}`}>
          {g === group && <motion.span layoutId="filter" className="absolute inset-0 rounded-full bg-berry" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
          <span className="relative">{g}</span></button>)}
      </div>
    </PageTop>
    <div className="gutter pb-24"><div className="wide grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {classes.filter(c => group === 'All' || c.group === group).map(c => <motion.div layout key={c.id} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }} transition={{ duration: .3 }}><ClassCard c={c} /></motion.div>)}
      </AnimatePresence>
    </div></div>
  </>
}

export function ClassPage({ c }: { c: ClassItem }) {
  const dates = nextDates(c)
  const [date, setDate] = useState(dates[0])
  const { add, on } = useStore()
  const sets = bundles.filter(b => b.has.includes(c.id))
  const near = [...classes.filter(k => k.group === c.group), ...classes].filter((k, i, a) => k.id !== c.id && a.indexOf(k) === i).slice(0, 3)
  return <>
    <section className="gutter pt-6 pb-16"><div className="wide grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <motion.div initial={{ clipPath: 'ellipse(0% 0% at 50% 50%)' }} animate={{ clipPath: 'ellipse(50% 50% at 50% 50%)' }} transition={{ duration: 1, delay: .25, ease: [.6, 0, .1, 1] }}>
        <Photo eager shot={c.photo} className="aspect-[1/1.05]" />
      </motion.div>
      <div className="grid gap-5">
        <TextLink to="classes">All classes</TextLink>
        <h1 tabIndex={-1} className="text-[clamp(44px,6vw,84px)]">{c.name}</h1>
        <p className="max-w-[46ch] text-xl">{c.text}</p>
        <p className="max-w-[46ch]"><b>Right for you if:</b> {c.who}</p>
        <div className="mt-2 grid gap-4 rounded-3xl bg-milk p-6">
          <div className="flex items-baseline justify-between"><span className="font-display text-4xl">{money(c.price)}</span><span>{c.length} from {c.time}</span></div>
          <fieldset><legend className="mb-2 font-medium">Choose a date</legend>
            <div className="grid grid-cols-2 gap-2">{dates.map(d => <label key={d} className="relative cursor-pointer">
              <input type="radio" name="date" value={d} checked={d === date} onChange={() => setDate(d)} className="peer sr-only" />
              <span className="grid min-h-12 place-items-center rounded-xl border-2 border-berry/30 font-medium transition-colors peer-checked:border-berry peer-checked:bg-berry peer-checked:text-butter peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2">{niceDate(d)}</span></label>)}</div>
          </fieldset>
          <Button onClick={() => add({ id: c.id, name: c.name, price: c.price, date })}>Add to bag</Button>
          {on('bundles') && on('offers') && sets.length > 0 && <p>Cheaper as part of {sets.map(b => b.name).join(' or ')}. <a href="#offers" className="font-bold underline underline-offset-4">See bundles</a></p>}
        </div>
      </div>
    </div></section>
    <section className="gutter bg-berry py-16 text-butter md:py-24"><div className="wide grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <div className="grid content-start gap-8"><h2 className="mid">What you’ll do</h2>
        {c.extra && <Photo shot={c.extra} className="aspect-[4/5] w-full max-w-[420px] rounded-[50%]" />}</div>
      <ol className="grid content-center gap-7 lg:gap-10">{c.steps.map((s, i) => <li key={s} className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-5 text-xl md:text-2xl">
        <span className="grid aspect-[1.35] place-items-center rounded-[50%] font-display text-2xl text-deep" style={{ background: `radial-gradient(ellipse at 30% 20%, #ffffffa0, #ffffff50 60%), ${c.color}` }}>{i + 1}</span>{s}</li>)}</ol>
    </div></section>
    <Band className="bg-milk"><h2 className="mid mb-10">You might also like</h2><div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{near.map(k => <ClassCard key={k.id} c={getClass(k.id)} />)}</div></Band>
  </>
}
