import { classes, studio, type BlockId, type ClassItem } from '../shop'

export interface BagItem { k: string; id: string; name: string; price: number; date?: string; qty: number }

export const money = (n: number) => new Intl.NumberFormat('en', {
  style: 'currency', currency: studio.currency, minimumFractionDigits: n % 1 ? 2 : 0,
}).format(n)

export const getClass = (id: string) => classes.find(c => c.id === id)!

export const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }
export const dateKey = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-')
const parse = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d) }
export const niceDate = (k: string) =>
  parse(k).toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' })

/** The next four weekly dates, starting at least two days from now. */
export function nextDates(c: ClassItem) {
  const d = startOfToday()
  d.setDate(d.getDate() + 2)
  while (d.getDay() !== c.day) d.setDate(d.getDate() + 1)
  return [0, 7, 14, 21].map(n => { const x = new Date(d); x.setDate(x.getDate() + n); return dateKey(x) })
}

/** Offers don't combine: this returns the one that saves the most. */
export function bestOffer(bag: BagItem[], code: string, on: (id: BlockId) => boolean) {
  const none = { name: '', amount: 0 }
  if (!on('offers')) return none
  const seats = bag.filter(i => i.date)
  const far = startOfToday()
  far.setDate(far.getDate() + 21)
  const total = (items: BagItem[]) => items.reduce((a, i) => a + i.qty * i.price, 0)
  const all = [
    on('friend') && { name: 'Bring a friend', amount: seats.reduce((a, i) => a + Math.floor(i.qty / 2) * i.price / 2, 0) },
    on('early') && { name: 'Book early', amount: total(seats.filter(i => parse(i.date!) >= far)) * .1 },
    on('first') && code === 'FIRST15' && { name: 'First class', amount: Math.max(0, ...seats.map(i => i.price)) * .15 },
    on('student') && code === 'STUDENT10' && { name: 'Student', amount: total(seats) * .1 },
  ].filter(o => !!o)
  const top = all.sort((a, b) => b.amount - a.amount)[0]
  return top ? { ...top, amount: Math.round(top.amount * 100) / 100 } : none
}
