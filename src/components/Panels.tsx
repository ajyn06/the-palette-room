import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useAuth } from '../lib/auth'
import { bestOffer, getClass, money, niceDate } from '../lib/pricing'
import { useStore } from '../lib/store'
import { Button, Modal } from './ui'

export function Bag({ message, setMessage }: { message: string; setMessage: (m: string) => void }) {
  const { bag, code, on, change, applyCode, setBagOpen } = useStore()
  const [draft, setDraft] = useState(code)
  const [tried, setTried] = useState(false)
  const sub = bag.reduce((a, i) => a + i.qty * i.price, 0)
  const offer = bestOffer(bag, code, on)
  const round = 'grid size-11 place-items-center rounded-full border-2 border-berry/30 text-xl disabled:opacity-40'
  return <Modal kind="side" label="Your bag" onClose={() => setBagOpen(false)}>
    <div className="flex items-center justify-between"><h2 className="text-4xl">Your bag</h2><Button tone="line" onClick={() => setBagOpen(false)}>Close</Button></div>
    {!bag.length && <p>Nothing here yet. Pick a class and a date to start.{code && ` Your code ${code} is saved for when you do.`}</p>}
    <div><AnimatePresence initial={false}>
      {bag.map(i => <motion.div key={i.k} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t-2 border-berry/20">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 py-4">
          <div><b>{i.name}</b>{i.date && <p className="text-[15px]">{niceDate(i.date)} at {getClass(i.id)?.time}</p>}</div>
          <b>{money(i.price * i.qty)}</b>
          <div className="flex items-center gap-3">
            <button className={round} aria-label={`One fewer ${i.name}`} onClick={() => change(i.k, -1)}>−</button><span>{i.qty}</span>
            <button className={round} aria-label={`One more ${i.name}`} disabled={i.qty > 7} onClick={() => change(i.k, 1)}>+</button>
          </div>
        </div>
      </motion.div>)}
    </AnimatePresence></div>
    {bag.length > 0 && <div className="mt-auto grid gap-3.5">
      {on('offers') && <form className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2.5" onSubmit={e => {
        e.preventDefault()
        setMessage(applyCode(draft) ? 'Code added. The best offer for your bag is used.' : draft.trim() ? 'That code isn’t valid. Check the spelling and try again.' : '')
      }}>
        <label className="grid gap-1.5 font-medium">Offer code<input id="promo" autoComplete="off" className="field" value={draft} onChange={e => setDraft(e.target.value)} /></label>
        <Button type="submit" tone="line">Apply</Button>
      </form>}
      <p role="status">{message}</p>
      <dl id="sums" className="grid grid-cols-[1fr_auto] gap-y-1 [&>dd]:text-right">
        <dt>Subtotal</dt><dd>{money(sub)}</dd>
        {offer.amount > 0 && <><dt className="font-bold">{offer.name} offer</dt><dd className="font-bold">−{money(offer.amount)}</dd></>}
        <dt className="font-display text-3xl">Total</dt><dd className="font-display text-3xl">{money(sub - offer.amount)}</dd>
      </dl>
      <Button onClick={() => setTried(true)}>Check out</Button>
      <p role="status">{tried && 'This is a demo site, so no order was placed and nothing was charged.'}</p>
    </div>}
  </Modal>
}

export function SignIn() {
  const { setOpen, signIn } = useAuth()
  const [email, setEmail] = useState(''), [name, setName] = useState('')
  const label = 'grid gap-1.5 font-medium'
  return <Modal label="Sign in" onClose={() => setOpen(false)}>
    <form className="grid gap-4" onSubmit={e => { e.preventDefault(); signIn(email, name); setOpen(false) }}>
      <div className="flex items-center justify-between gap-4"><h2 className="text-4xl">Sign in</h2><button type="button" aria-label="Close" onClick={() => setOpen(false)} className="grid size-11 place-items-center text-3xl">×</button></div>
      <p>This is a demo, so any name and email will do. They stay in this browser.</p>
      <label className={label}>Name<input id="a-name" autoComplete="name" className="field" value={name} onChange={e => setName(e.target.value)} /></label>
      <label className={label}>Email<input id="a-email" type="email" required autoComplete="email" className="field" value={email} onChange={e => setEmail(e.target.value)} /></label>
      <Button type="submit">Sign in</Button>
    </form>
  </Modal>
}
