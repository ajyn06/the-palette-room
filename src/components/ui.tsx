import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type HTMLMotionProps } from 'motion/react'
import { picture } from '../lib/images'
import { studio, type Shot } from '../shop'

const tones = {
  berry: 'bg-berry text-butter hover:bg-deep',
  butter: 'bg-butter text-berry hover:bg-milk',
  line: 'border-2 border-current hover:bg-current/10',
}
type Tone = keyof typeof tones
const shape = 'inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2 text-center font-bold transition-colors'

export const Button = ({ tone = 'berry', className = '', ...p }: HTMLMotionProps<'button'> & { tone?: Tone }) =>
  <motion.button type="button" whileTap={{ scale: .95 }} className={`${shape} ${tones[tone]} ${className}`} {...p} />

export const LinkButton = ({ to, tone = 'berry', className = '', children }: { to: string; tone?: Tone; className?: string; children: ReactNode }) =>
  <a href={`#${to}`} className={`${shape} ${tones[tone]} ${className}`}>{children}</a>

export const TextLink = ({ to, children }: { to: string; children: ReactNode }) =>
  <a href={`#${to}`} className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-6 hover:decoration-4">{children}</a>

export const Band = ({ className = '', children }: { className?: string; children: ReactNode }) =>
  <section className={`gutter py-16 md:py-24 ${className}`}><div className="wide">{children}</div></section>

/** The heading at the top of each inner page. */
export const PageTop = ({ title, text, children }: { title: string; text: string; children?: ReactNode }) =>
  <section className="gutter pt-10 pb-10 md:pt-16"><div className="wide grid gap-5">
    <h1 tabIndex={-1} className="big max-w-[14ch]">{title}</h1>
    <p className="max-w-[54ch] text-lg md:text-xl">{text}</p>{children}
  </div></section>

/** A photo cropped around one point. */
export function Photo({ shot, className = '', eager, zoomOnHover }: { shot: Shot; className?: string; eager?: boolean; zoomOnHover?: boolean }) {
  const p = picture(shot.file)
  const at = `${shot.x}% ${shot.y}%`, zoom = shot.zoom ?? 1
  return <div className={`relative overflow-hidden bg-[#e9c6b4] ${className}`}>
    {p && <div className={`h-full w-full ${zoomOnHover ? 'transition-transform duration-700 group-hover:scale-106 motion-reduce:transition-none' : ''}`}>
      <img src={p.src} srcSet={`${p.small} 800w, ${p.src} 1800w`} sizes={`(max-width: 700px) ${Math.round(100 * zoom)}vw, ${Math.round(50 * zoom)}vw`}
        alt={shot.alt} loading={eager ? 'eager' : 'lazy'} className="h-full w-full object-cover"
        style={{ objectPosition: at, transformOrigin: at, scale: zoom }} />
    </div>}
  </div>
}

/** A full-width photo that drifts slower than the page. */
export function DriftPhoto({ shot, className = '' }: { shot: Shot; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  return <div ref={ref} className={`overflow-hidden ${className}`}>
    <motion.div style={{ y, scale: 1.2 }} className="h-full"><Photo shot={shot} className="h-full" /></motion.div>
  </div>
}

export function Logo({ wide }: { wide?: boolean }) {
  const p = wide ? picture('logo-wide') ?? picture('logo') : picture('logo')
  return p
    ? <img src={p.small} alt={studio.name} className={wide ? 'h-auto w-[190px] sm:w-[250px]' : 'h-auto w-56'} />
    : <span className="font-display text-2xl">{studio.name}</span>
}

/** A modal on the native dialog element, so focus stays inside and Esc closes it. */
export function Modal({ label, kind = 'box', onClose, children }: {
  label: string; kind?: 'box' | 'side' | 'photo'; onClose: () => void; children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const from = document.activeElement as HTMLElement | null
    if (!ref.current!.open) ref.current!.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = ''; from?.focus?.({ preventScroll: true }) }
  }, [])
  const side = kind === 'side'
  return <dialog ref={ref} aria-label={label} onCancel={e => { e.preventDefault(); onClose() }}
    className={`fixed inset-0 m-0 flex h-full max-h-none w-full max-w-none overflow-hidden bg-transparent text-berry backdrop:bg-transparent ${side ? 'justify-end' : 'items-center justify-center p-4'}`}>
    <motion.div className={`absolute inset-0 ${kind === 'photo' ? 'bg-deep/95' : 'bg-deep/70'}`} onClick={onClose}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
    <motion.div transition={{ type: 'spring', stiffness: 320, damping: 34 }}
      {...(side
        ? { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } }
        : { initial: { opacity: 0, scale: .94 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: .96 } })}
      className={`relative ${kind === 'photo' ? 'text-butter' : 'overflow-y-auto bg-milk p-6'} ${side ? 'flex h-full w-full max-w-[440px] flex-col gap-4' : kind === 'box' ? 'max-h-full w-full max-w-[430px] rounded-3xl' : ''}`}>
      {children}
    </motion.div>
  </dialog>
}
