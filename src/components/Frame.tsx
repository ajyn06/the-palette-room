import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useAuth } from '../lib/auth'
import { useStore } from '../lib/store'
import { studio, type BlockId } from '../shop'
import { Button, Logo, Modal } from './ui'

const pages: [string, string, BlockId?][] = [
  ['classes', 'Classes'], ['chart', 'Face chart', 'chart'], ['shop', 'Shop', 'kits'], ['offers', 'Offers', 'offers'],
  ['studio', 'Studio'], ['gallery', 'Gallery', 'gallery'], ['groups', 'Groups', 'party'],
]

export function Header({ route }: { route: string }) {
  const { count, setBagOpen, on } = useStore()
  const { user, setOpen, signOut } = useAuth()
  const [menu, setMenu] = useState(false)
  const links = pages.filter(([, , need]) => !need || on(need))
  const here = route.startsWith('class-') ? 'classes' : route
  return <header className="gutter sticky top-0 z-20 bg-butter py-3">
    <div className="wide flex items-center gap-2 sm:gap-5">
      <a href="#home" className="mr-auto shrink-0"><Logo wide /></a>
      <nav aria-label="Main" className="hidden gap-5 xl:flex">
        {links.map(([to, t]) => <a key={to} href={`#${to}`} aria-current={here === to ? 'page' : undefined} className="relative py-2.5 font-medium">
          {t}{here === to && <motion.span layoutId="here" className="absolute inset-x-0 bottom-1 h-[3px] rounded-full bg-berry" />}
        </a>)}
      </nav>
      {user
        ? <details className="relative">
            <summary aria-label={`Account: ${user.name}`} className="grid size-11 list-none place-items-center rounded-full border-2 border-berry font-bold [&::-webkit-details-marker]:hidden">{user.name[0]?.toUpperCase()}</summary>
            <div className="absolute right-0 top-14 grid w-64 gap-3 rounded-2xl bg-milk p-4 shadow-xl"><p className="break-words">Hello {user.name}<br /><span className="text-[15px]">{user.email}</span></p><Button tone="line" onClick={signOut}>Sign out</Button></div>
          </details>
        : <button className="hidden min-h-11 px-1 font-bold whitespace-nowrap underline-offset-4 hover:underline sm:block" onClick={() => setOpen(true)}>Sign in</button>}
      <Button className="min-h-11! px-4! whitespace-nowrap" onClick={() => setBagOpen(true)} aria-label={`Bag, ${count} items`}>
        Bag <motion.span key={count} initial={{ scale: 1.9 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 12 }} className="ml-1.5 inline-block">{count}</motion.span>
      </Button>
      <button aria-label="Open menu" onClick={() => setMenu(true)} className="grid size-11 place-items-center xl:hidden">
        <svg width="26" height="18" aria-hidden="true"><path d="M1 3H25M1 15H25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
      </button>
    </div>
    <AnimatePresence>{menu && <Modal key="menu" kind="side" label="Menu" onClose={() => setMenu(false)}>
      <Button tone="line" className="self-end" onClick={() => setMenu(false)}>Close</Button>
      <nav aria-label="Pages" className="grid">{[['home', 'Home'], ...links].map(([to, t]) =>
        <a key={to} href={`#${to}`} onClick={() => setMenu(false)} className="py-2 font-display text-[34px] leading-tight">{t}</a>)}</nav>
      {!user && <Button className="mt-auto" onClick={() => { setMenu(false); setOpen(true) }}>Sign in</Button>}
    </Modal>}</AnimatePresence>
  </header>
}

export function Footer() {
  const { on } = useStore()
  return <footer className="gutter bg-deep pt-16 pb-24 text-butter">
    <div className="wide grid gap-12 md:grid-cols-[auto_1fr_auto] md:gap-20">
      <a href="#home" className="grid aspect-[1.45] w-80 max-w-full place-items-center rounded-[50%] bg-butter"><Logo /></a>
      <nav aria-label="Footer" className="grid grid-cols-2 content-center gap-x-8 self-center">
        {pages.filter(([, , need]) => !need || on(need)).map(([to, t]) => <a key={to} href={`#${to}`} className="py-2 underline-offset-4 hover:underline">{t}</a>)}
      </nav>
      <p className="self-center leading-8">{studio.address}<br />{studio.email}<br />{studio.phone}</p>
    </div>
    <div className="wide mt-12 grid gap-2 border-t-2 border-butter/25 pt-6 text-[15px]">
      <p className="font-bold">{studio.copyright}</p>
      <p>This is a demo site. The studio, classes, dates and prices are made up, and nothing here can be booked or bought.</p>
    </div>
  </footer>
}

/** A berry oval that lifts away each time you change page. */
export const Curtain = () => <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40 bg-berry"
  initial={{ clipPath: 'ellipse(120% 120% at 50% 0%)' }} animate={{ clipPath: 'ellipse(120% 0% at 50% 0%)' }}
  transition={{ duration: .65, ease: [.7, 0, .2, 1] }} />
