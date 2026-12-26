import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { Curtain, Footer, Header } from './components/Frame'
import { Bag, SignIn } from './components/Panels'
import { useAuth } from './lib/auth'
import { useRoute } from './lib/route'
import { useStore } from './lib/store'
import { Chart } from './pages/Chart'
import { Classes, ClassPage } from './pages/Classes'
import { Home } from './pages/Home'
import { Offers, Shop } from './pages/Shop'
import { Gallery, Groups, Studio } from './pages/Studio'
import { classes, studio } from './shop'

export function App() {
  const { on, bagOpen, setBagOpen, applyCode, bag } = useStore()
  const { open } = useAuth()
  const route = useRoute()
  const first = useRef(route)
  const moved = useRef(false)
  const [message, setMessage] = useState('')
  const useCode = (code: string) => { applyCode(code); setMessage(`${code} is added. The best offer for your bag is used.`); setBagOpen(true) }

  const c = classes.find(k => route === `class-${k.id}`)
  const page = c ? { title: c.name, view: <ClassPage key={c.id} c={c} /> }
    : route === 'classes' ? { title: 'Classes', view: <Classes /> }
    : route === 'chart' && on('chart') ? { title: 'Face chart', view: <Chart /> }
    : route === 'shop' && on('kits') ? { title: 'Shop', view: <Shop /> }
    : route === 'offers' && on('offers') ? { title: 'Offers', view: <Offers onCode={useCode} /> }
    : route === 'studio' ? { title: 'Studio', view: <Studio /> }
    : route === 'gallery' && on('gallery') ? { title: 'Gallery', view: <Gallery /> }
    : route === 'groups' && on('party') ? { title: 'Groups', view: <Groups /> }
    : { title: '', view: <Home /> }

  useEffect(() => {
    document.title = page.title ? `${page.title}, ${studio.name}` : studio.name
    if (route !== first.current) moved.current = true
    if (!moved.current) return
    scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
  }, [route])

  if (route !== first.current) moved.current = true
  return <MotionConfig reducedMotion="user">
    <Header route={route} />
    <main>{page.view}</main>
    <Footer />
    {moved.current && <Curtain key={route} />}
    <AnimatePresence>{bagOpen && <Bag key="bag" message={bag.length ? message : ''} setMessage={setMessage} />}</AnimatePresence>
    <AnimatePresence>{open && <SignIn key="auth" />}</AnimatePresence>
  </MotionConfig>
}
