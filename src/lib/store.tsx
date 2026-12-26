import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { offers, show, type BlockId } from '../shop'
import { dateKey, startOfToday, type BagItem } from './pricing'

interface Saved { bag: BagItem[]; code: string; form: Record<string, string> }
const KEY = 'palette-room'

function load(): Saved {
  const s: Saved = { bag: [], code: '', form: {} }
  try { Object.assign(s, JSON.parse(localStorage.getItem(KEY) ?? '{}')) } catch { /* storage unavailable */ }
  const today = dateKey(startOfToday())
  s.bag = s.bag.filter(i => !i.date || i.date >= today)
  return s
}

function useStoreValue() {
  const [saved, setSaved] = useState(load)
  const [bagOpen, setBagOpen] = useState(false)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch { /* same */ } }, [saved])

  const on = (id: BlockId) => show[id]
  return {
    ...saved, on, bagOpen, setBagOpen,
    count: saved.bag.reduce((a, i) => a + i.qty, 0),
    add(item: Omit<BagItem, 'k' | 'qty'>) {
      const k = item.id + (item.date ?? '')
      setSaved(s => ({
        ...s,
        bag: s.bag.some(i => i.k === k)
          ? s.bag.map(i => i.k === k ? { ...i, qty: Math.min(8, i.qty + 1) } : i)
          : [...s.bag, { ...item, k, qty: 1 }],
      }))
      setBagOpen(true)
    },
    change(k: string, by: number) {
      setSaved(s => ({ ...s, bag: s.bag.map(i => i.k === k ? { ...i, qty: i.qty + by } : i).filter(i => i.qty > 0) }))
    },
    /** Returns false when the code isn't valid. */
    applyCode(value: string) {
      const code = value.trim().toUpperCase()
      const ok = on('offers') && offers.some(o => o.code === code && on(o.id))
      setSaved(s => ({ ...s, code: ok ? code : '' }))
      return ok
    },
    setField(id: string, value: string) { setSaved(s => ({ ...s, form: { ...s.form, [id]: value } })) },
  }
}

const Ctx = createContext<ReturnType<typeof useStoreValue> | null>(null)
export const StoreProvider = ({ children }: { children: ReactNode }) =>
  <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>
export const useStore = () => useContext(Ctx)!
