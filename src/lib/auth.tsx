import { createContext, useContext, useState, type ReactNode } from 'react'

/* A pretend sign-in for the demo site. It keeps a name and email in this
   browser only, sends nothing anywhere and never asks for a password. */
export interface User { email: string; name: string }
const KEY = 'palette-room-preview-user'
const load = (): User | null => { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null') } catch { return null } }

function useAuthValue() {
  const [user, setUser] = useState(load)
  const [open, setOpen] = useState(false)
  return {
    user, open, setOpen,
    signIn(email: string, name: string) {
      const u = { email, name: name.trim() || email.split('@')[0] }
      try { localStorage.setItem(KEY, JSON.stringify(u)) } catch { /* storage unavailable */ }
      setUser(u)
    },
    signOut() {
      try { localStorage.removeItem(KEY) } catch { /* same */ }
      setUser(null)
    },
  }
}

const Ctx = createContext<ReturnType<typeof useAuthValue> | null>(null)
export const AuthProvider = ({ children }: { children: ReactNode }) =>
  <Ctx.Provider value={useAuthValue()}>{children}</Ctx.Provider>
export const useAuth = () => useContext(Ctx)!
