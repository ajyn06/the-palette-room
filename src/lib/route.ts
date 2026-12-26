import { useSyncExternalStore } from 'react'

/** The page name after # in the address: '' is home, 'class-eyes' is a class. */
const read = () => location.hash.slice(1) || 'home'
const listen = (f: () => void) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }
export const useRoute = () => useSyncExternalStore(listen, read)
