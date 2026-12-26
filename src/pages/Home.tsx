import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { bare, Face } from '../components/Face'
import { Band, Button, DriftPhoto, LinkButton, Photo, TextLink } from '../components/ui'
import { picture } from '../lib/images'
import { getClass, money, nextDates, niceDate } from '../lib/pricing'
import { useStore } from '../lib/store'
import { classes, kits, offers } from '../shop'

/* Where the pans sit in images/gallery/im2, as percentages of the photo. */
const left = [59.7, 68.4, 76.9, 85.4], top = [18, 31, 43.7, 56.5]

function Opening() {
  const [pick, setPick] = useState('eyes')
  const { add } = useStore()
  const c = getClass(pick), date = nextDates(c)[0]
  const photo = picture('gallery/im2')
  return <section className="relative overflow-hidden lg:min-h-[min(860px,calc(100svh-70px))]">
    <motion.div className="stage relative h-[92vw] max-h-[620px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[66%]"
      initial={{ clipPath: 'ellipse(6% 8% at 80% 45%)' }} animate={{ clipPath: 'ellipse(104% 118% at 104% 50%)' }} transition={{ duration: 1.3, delay: .15, ease: [.7, 0, .15, 1] }}>
      <div className="stage-photo">
        {photo && <img src={photo.src} srcSet={`${photo.small} 800w, ${photo.src} 1800w`} sizes="(max-width: 1023px) 130vw, 90vw" alt="Model with bright eyeshadow holding a palette over half their face" className="h-full w-full object-cover" />}
        <div role="group" aria-label="Choose a class from the palette">
          {classes.map(k => <button key={k.id} aria-label={k.name} aria-pressed={k.id === pick} onClick={() => setPick(k.id)}
            className="group absolute rounded-[6%] focus-visible:outline-butter" style={{ left: `${left[k.pan[0]]}%`, top: `${top[k.pan[1]]}%`, width: '8.2%', height: '12.3%' }}>
            <span className="absolute inset-0 grid place-items-center rounded-[inherit] border-0 border-white transition-[border-width] group-hover:border-3 group-aria-pressed:border-4">
              <span className="size-2.5 rounded-full bg-white shadow-[0_0_0_3px_#0003] transition-transform group-hover:scale-150 group-aria-pressed:scale-0 sm:size-3" />
            </span>
          </button>)}
        </div>
      </div>
    </motion.div>
    <div className="gutter pointer-events-none relative">
      <div className="wide grid content-center gap-8 py-9 lg:min-h-[min(860px,calc(100svh-70px))] lg:py-10 [&>*]:pointer-events-auto">
        <div className="lg:max-w-[38%]">
          <h1 tabIndex={-1} className="text-[clamp(46px,5.9vw,88px)]">Learn to do your own makeup</h1>
          <svg viewBox="0 0 420 34" className="mt-3 block w-full max-w-[420px] lg:max-w-[360px]" aria-hidden="true">
            <motion.path key={pick} d="M12 20C90 6 150 28 230 16S350 10 408 18" fill="none" stroke={c.color} strokeWidth="17" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .7, ease: 'easeOut' }} />
          </svg>
        </div>
        <div aria-live="polite" className="lg:min-h-[236px] lg:max-w-[31%]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={pick} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .18 }} className="grid gap-3">
              <h2 className="text-[32px]">{c.name}, {money(c.price)}</h2>
              <p className="max-w-[44ch] text-lg">{c.text}</p>
              <p>Next on {niceDate(date)} at {c.time}</p>
              <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2"><Button onClick={() => add({ id: c.id, name: c.name, price: c.price, date })}>Add to bag</Button><TextLink to={`class-${c.id}`}>See the class</TextLink></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  </section>
}

/** The class names as a big list; a photo follows the pointer. */
function Index() {
  const [over, setOver] = useState<string | null>(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 170, damping: 22 }), sy = useSpring(y, { stiffness: 170, damping: 22 })
  const c = over ? getClass(over) : null
  return <Band className="bg-berry text-butter">
    <h2 className="mb-8 text-2xl">Eight classes, up to eight people in each</h2>
    <div onPointerMove={e => { if (e.pointerType === 'mouse') { x.set(e.clientX); y.set(e.clientY) } }} onPointerLeave={() => setOver(null)}>
      {classes.map(k => <a key={k.id} href={`#class-${k.id}`} onPointerEnter={e => e.pointerType === 'mouse' && setOver(k.id)}
        className={`flex items-center gap-4 py-1.5 transition-opacity duration-200 md:py-0.5 ${over && over !== k.id ? 'opacity-45' : ''}`}>
        <Photo shot={k.photo} className="size-16 shrink-0 rounded-[50%] md:hidden" />
        <motion.span animate={{ x: over === k.id ? 22 : 0 }} className="font-display text-[clamp(29px,6.6vw,84px)] leading-[1.12] tracking-tight">{k.name}</motion.span>
        <span className="ml-auto text-lg md:text-xl">{money(k.price)}</span>
      </a>)}
    </div>
    <AnimatePresence>{c && <motion.div key="peek" aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-10 hidden md:block"
      initial={{ opacity: 0, scale: .5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .5 }}>
      <div className="absolute -top-36 left-10"><Photo shot={c.photo} className="h-72 w-56 rounded-[50%]" /></div>
    </motion.div>}</AnimatePresence>
  </Band>
}

export function Home() {
  const { on } = useStore()
  return <>
    <Opening />
    <Index />
    <section className="grid bg-milk md:grid-cols-2">
      <DriftPhoto className="h-[80vw] md:h-[680px]" shot={{ file: 'gallery/img7', x: 84, y: 60, alt: 'A hand holding up makeup brushes against yellow' }} />
      <div className="gutter grid content-center justify-items-start gap-6 py-14 md:pl-[7vw]">
        <h2 className="mid">You hold the brush</h2>
        <p className="max-w-[44ch] text-lg">The teacher shows one step, you do it on your own face, and we fix it together before the next. You leave knowing how you did it.</p>
        <LinkButton to="studio">See how a class runs</LinkButton>
      </div>
    </section>
    {on('chart') && <Band>
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
        <div className="grid justify-items-start gap-6 md:order-none"><h2 className="mid">Try the colours first</h2><p className="max-w-[44ch] text-lg">Makeup artists plan a look on a face chart before touching skin. Ours has all sixteen shades from the palette.</p><LinkButton to="chart">Open the face chart</LinkButton></div>
        <a href="#chart" aria-label="Open the face chart" className="mx-auto block aspect-square w-full max-w-[460px] overflow-hidden rounded-[50%] bg-[#f3b9a6] px-10 pt-8"><Face look={{ ...bare, brow: .8, shadow: '#1f82d2', lip: '#ec2a62', blush: '#f07a50', liner: true, glow: true }} skin={2} /></a>
      </div>
    </Band>}
    {on('kits') && <section className="bg-milk">
      <DriftPhoto className="h-[74vw] max-h-[700px]" shot={{ file: 'gallery/img10', x: 50, y: 55, alt: 'Palettes, brushes and powders spread across a white table' }} />
      <div className="gutter py-14 md:py-20"><div className="wide grid gap-8 md:grid-cols-2 md:gap-20">
        <div className="grid content-start justify-items-start gap-6"><h2 className="mid">Practise at home</h2><p className="max-w-[44ch] text-lg">The tools and colours you use in class, ready for your own table.</p><LinkButton to="shop">Visit the shop</LinkButton></div>
        <ul>{kits.map(k => <li key={k.id} className="flex items-baseline justify-between gap-4 border-b-2 border-berry/20 py-3 font-display text-2xl"><span>{k.name}</span><span>{money(k.price)}</span></li>)}</ul>
      </div></div>
    </section>}
    {on('offers') && <Band className="bg-berry text-butter"><div className="grid justify-items-start gap-6">
      <h2 className="big max-w-[13ch]">{on('friend') ? 'Bring a friend for half price' : 'Ways to pay less'}</h2>
      <p className="max-w-[50ch] text-lg">{on('friend') ? offers.find(o => o.id === 'friend')!.text : 'See the offers running now.'}</p><LinkButton to="offers" tone="butter">See all offers</LinkButton>
    </div></Band>}
  </>
}
