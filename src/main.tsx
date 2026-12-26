import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'
import { AuthProvider } from './lib/auth'
import { picture } from './lib/images'
import { StoreProvider } from './lib/store'
import { studio } from './shop'

document.title = studio.name
const drawn = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#631d3f"/><circle cx="16" cy="16" r="9" fill="#ffec8e"/></svg>')}`
const icon = picture('icon')?.small ?? drawn
document.head.append(Object.assign(document.createElement('link'), { rel: 'icon', href: icon }))

createRoot(document.getElementById('root')!).render(
  <StrictMode><AuthProvider><StoreProvider><App /></StoreProvider></AuthProvider></StrictMode>,
)
