import { useState } from 'react'
import { motion, useSpring, useTransform } from 'motion/react'
import { Band, Button, Logo, PageTop, Photo } from '../components/ui'
import { getClass, money } from '../lib/pricing'
import { useStore } from '../lib/store'
import { bundles, giftAmounts, kits, offers } from '../shop'

export function GiftCard() {
  const [amount, setAmount] = useState(75)
  const { add } = useStore()
  const x = useSpring(0, { stiffness: 160, damping: 16 }), y = useSpring(0, { stiffness: 160, damping: 16 })
  const rotateY = useTransform(x, [-.5, .5], [-16, 16]), rotateX = useTransform(y, [-.5, .5], [13, -13])
  return <Band className="bg-berry text-butter"><div className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
    <div style={{ perspective: 900 }} aria-hidden="true" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5) }} onPointerLeave={() => { x.set(0); y.set(0) }}>
      <motion.div style={{ rotateX, rotateY }} className="relative flex aspect-[1.6] w-full items-end justify-between overflow-hidden rounded-3xl bg-butter p-6 text-berry shadow-[0_26px_40px_#0005]">
        <div className="absolute top-[22%] -right-[9%] h-[105%] w-[60%]"><Photo shot={{ file: 'gallery/img9', x: 48, y: 30, zoom: 1.25, alt: '' }} className="h-full rounded-[50%]" /></div>
        <span className="absolute top-6 left-6"><Logo wide /></span>
        <motion.b key={amount} initial={{ y: 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative font-display text-[clamp(56px,7vw,92px)] leading-none font-medium">{money(amount)}</motion.b>
      </motion.div>
    </div>
    <div className="grid justify-items-start gap-6"><h2 className="mid">Give a class</h2><p className="max-w-[44ch] text-lg">A gift card works for any class, bundle or product, so they can choose for themselves.</p>
      <div role="group" aria-label="Gift card amount" className="flex flex-wrap gap-2.5">{giftAmounts.map(a => <button key={a} aria-pressed={a === amount} onClick={() => setAmount(a)} className={`min-h-12 rounded-full border-2 border-butter px-5 font-bold transition-colors ${a === amount ? 'bg-butter text-berry' : ''}`}>{money(a)}</button>)}</div>
      <Button tone="butter" onClick={() => add({ id: `gift-${amount}`, name: `Gift card ${money(amount)}`, price: amount })}>Add gift card</Button></div>
  </div></Band>
}

export function Shop() {
  const { add, on } = useStore()
  return <>
    <PageTop title="The shop" text="A few good things to practise with, all used in class." />
    <div className="gutter pb-24"><div className="wide grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{kits.map((k, i) => <article key={k.id} className={`group grid content-start gap-4 ${i % 2 ? 'sm:max-lg:mt-24' : ''} ${i % 3 === 1 ? 'lg:mt-24' : ''}`}>
      <Photo zoomOnHover shot={k.photo} className={`aspect-[5/6] ${i % 2 ? 'rounded-b-[50%]' : 'rounded-t-[50%]'}`} />
      <div className="flex items-baseline justify-between gap-4"><h2 className="text-[clamp(26px,2.4vw,32px)]">{k.name}</h2><span className="font-display text-3xl">{money(k.price)}</span></div>
      <p className="text-lg">{k.text}</p><Button className="justify-self-start" onClick={() => add({ id: k.id, name: k.name, price: k.price })}>Add to bag</Button>
    </article>)}</div></div>
    {on('gift') && <GiftCard />}
  </>
}

export function Offers({ onCode }: { onCode: (c: string) => void }) {
  const { add, on } = useStore()
  return <>
    <PageTop title="Pay a little less" text="Offers don’t combine. Your bag uses whichever saves you the most." />
    <div className="gutter pb-20"><div className="wide grid gap-6 md:grid-cols-2">{offers.filter(o => on(o.id)).map((o, i) => <motion.article key={o.id} whileHover={{ rotate: i % 2 ? 1 : -1, y: -4 }} className="ticket grid min-h-80 content-between gap-6 rounded-2xl bg-berry p-8 text-butter md:p-10">
      <div className="grid gap-3"><p className="font-display text-[clamp(56px,7vw,92px)] leading-none">{o.big}</p><h2 className="text-3xl">{o.name}</h2><p className="max-w-[40ch] text-lg">{o.text}</p></div>
      {o.code ? <Button tone="butter" className="justify-self-start" onClick={() => onCode(o.code!)}>Use code {o.code}</Button> : <p className="flex min-h-12 items-center font-bold">Applied in your bag automatically</p>}
    </motion.article>)}</div></div>
    {on('bundles') && <Band className="bg-milk"><h2 className="mid mb-3">Book a set</h2><p className="mb-10 text-lg">Take the classes at your own pace.</p>
      <div className="grid gap-10 lg:grid-cols-3">{bundles.map(b => { const list = b.has.map(getClass); return <article key={b.id} className="group grid grid-rows-[auto_auto_1fr_auto] gap-4">
        <div className="flex h-48 -space-x-10">{list.map(c => <Photo key={c.id} shot={c.photo} className="flex-1 rounded-[50%] ring-6 ring-milk transition-transform duration-500 group-hover:-translate-y-2" />)}</div>
        <div className="flex items-baseline justify-between gap-4"><h3 className="text-3xl">{b.name}</h3><span className="font-display text-3xl">{money(b.price)}</span></div>
        <p className="text-lg">{list.map(c => c.name).join(', ')}.<br /><b>You save {money(list.reduce((a, c) => a + c.price, 0) - b.price)}.</b></p>
        <Button className="justify-self-start" onClick={() => add({ id: b.id, name: b.name, price: b.price })}>Add bundle</Button></article> })}</div></Band>}
  </>
}
